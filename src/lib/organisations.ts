import { entitlementForPackage } from "@/config/org-packages";
import { publishedCourses } from "@/data/published-courses";
import type { StudyPackageId } from "@/config/packages";
import { packageById } from "@/config/packages";
import { plainTitle } from "@/lib/scorm-files";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import type { SupabaseClient } from "@supabase/supabase-js";

export type OrgMemberStatus = "active" | "invited" | "paused";

export type OrgMemberRecord = {
  id: string;
  fullName: string;
  email: string;
  jobRole: string;
  status: OrgMemberStatus;
  userId: string | null;
  assignedCourseIds: string[];
  progressAvg: number;
  lastActive: string;
};

export type OrgCourseOption = {
  id: string;
  title: string;
  category: string;
  minutes: number;
};

export type OrganisationWorkspace = {
  id: string;
  name: string;
  packageId: StudyPackageId;
  seatLimit: number;
  courseSlotLimit: number | null;
  packageLabel: string;
  members: OrgMemberRecord[];
  catalogue: OrgCourseOption[];
  insights: {
    activeSeats: number;
    invited: number;
    assignments: number;
    avgProgress: number;
    completedish: number;
    atRisk: number;
    seatsRemaining: number;
    seatUsage: number;
    coursesRemaining: number | null;
  };
};

type OrgRow = {
  id: string;
  name: string;
  package_id: string;
  seat_limit: number;
  course_slot_limit: number | null;
};

type MemberRow = {
  id: string;
  full_name: string;
  email: string;
  job_role: string;
  status: OrgMemberStatus;
  user_id: string | null;
  created_at: string;
};

type AssignmentRow = {
  id: string;
  member_id: string;
  course_key: string;
  course_title: string;
};

function isStudyPackageId(value: string): value is StudyPackageId {
  return value === "single" || value === "bundle" || value === "corporate";
}

async function writeClient(): Promise<SupabaseClient> {
  return createServiceClient() ?? (await createClient());
}

export async function organisationsReady() {
  try {
    const supabase = await createClient();
    const { error } = await supabase.from("organisations").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

export type OrganisationSummary = {
  id: string;
  name: string;
  packageId: string;
  seatLimit: number;
  people: number;
  allocations: number;
  createdAt: string;
};

/** Every organisation with its people and course allocation counts, for staff. */
export async function listOrganisationSummaries(): Promise<{ organisations: OrganisationSummary[]; error: string | null }> {
  const supabase = await createClient();
  const [orgs, members, assignments] = await Promise.all([
    supabase.from("organisations").select("id, name, package_id, seat_limit, created_at").order("created_at", { ascending: false }),
    supabase.from("organisation_members").select("organisation_id"),
    supabase.from("organisation_assignments").select("organisation_id"),
  ]);
  const error = orgs.error ?? members.error ?? assignments.error;
  if (error) return { organisations: [], error: error.message };

  const count = (rows: { organisation_id: string }[] | null) => {
    const totals = new Map<string, number>();
    for (const row of rows ?? []) totals.set(row.organisation_id, (totals.get(row.organisation_id) ?? 0) + 1);
    return totals;
  };
  const people = count(members.data as { organisation_id: string }[] | null);
  const allocations = count(assignments.data as { organisation_id: string }[] | null);
  return {
    organisations: ((orgs.data ?? []) as (OrgRow & { created_at: string })[]).map((org) => ({
      id: org.id,
      name: org.name,
      packageId: org.package_id,
      seatLimit: org.seat_limit,
      people: people.get(org.id) ?? 0,
      allocations: allocations.get(org.id) ?? 0,
      createdAt: org.created_at,
    })),
    error: null,
  };
}

async function ensureCorporateAdminRole(userId: string, client: SupabaseClient) {
  const { data: role } = await client.from("roles").select("id").eq("name", "corporate_admin").maybeSingle();
  if (!role?.id) return;
  await client.from("user_roles").upsert(
    { user_id: userId, role_id: role.id },
    { onConflict: "user_id,role_id", ignoreDuplicates: true },
  );
}

/** Create or refresh an organisation when a corporate/bundle payment is approved. */
export async function provisionOrganisationFromPayment(input: {
  payerName: string;
  email: string;
  packageId: string;
  userId?: string;
}) {
  if (!isStudyPackageId(input.packageId) || input.packageId === "single") {
    return { ok: true as const, skipped: true as const };
  }

  const client = await writeClient();
  const entitlement = entitlementForPackage(input.packageId);
  const email = input.email.trim().toLowerCase();
  const orgName = input.payerName.trim() || `${email} organisation`;

  const { data: profile } = await client.from("profiles").select("id, email, full_name").eq("email", email).maybeSingle();
  const adminUserId = input.userId || profile?.id || null;

  let organisationId: string | null = null;

  if (adminUserId) {
    const { data: existingAdminLinks } = await client
      .from("organisation_admins")
      .select("organisation_id")
      .eq("user_id", adminUserId)
      .limit(1);
    organisationId = existingAdminLinks?.[0]?.organisation_id ?? null;
  }

  if (!organisationId) {
    const { data: created, error } = await client
      .from("organisations")
      .insert({
        name: orgName,
        package_id: input.packageId,
        seat_limit: entitlement.seats,
        course_slot_limit: entitlement.courseSlots === "unlimited" ? null : entitlement.courseSlots,
      })
      .select("id")
      .single();
    if (error || !created) {
      return { ok: false as const, error: error?.message || "Could not create organisation." };
    }
    organisationId = created.id;
  } else {
    await client
      .from("organisations")
      .update({
        name: orgName,
        package_id: input.packageId,
        seat_limit: entitlement.seats,
        course_slot_limit: entitlement.courseSlots === "unlimited" ? null : entitlement.courseSlots,
        updated_at: new Date().toISOString(),
      })
      .eq("id", organisationId);
  }

  if (adminUserId) {
    await client.from("organisation_admins").upsert({
      organisation_id: organisationId,
      user_id: adminUserId,
    });
    await ensureCorporateAdminRole(adminUserId, client);
  }

  return { ok: true as const, organisationId };
}

export async function getOrganisationForCurrentUser(): Promise<
  | { ok: true; workspace: OrganisationWorkspace }
  | { ok: false; error: string; code?: "no_org" | "not_ready" | "auth" }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Sign in with your organisation account.", code: "auth" };

  const ready = await organisationsReady();
  if (!ready) {
    return {
      ok: false,
      error: "Organisation tables are not installed yet. An admin must run the organisations SQL migration once.",
      code: "not_ready",
    };
  }

  const { data: adminRows } = await supabase
    .from("organisation_admins")
    .select("organisation_id")
    .eq("user_id", user.id)
    .limit(1);

  let orgId = adminRows?.[0]?.organisation_id as string | undefined;

  if (!orgId) {
    const email = (user.email ?? "").trim().toLowerCase();
    const { data: payments } = await supabase
      .from("payment_proofs")
      .select("payer_name, email, package_id, status")
      .eq("status", "approved")
      .ilike("email", email)
      .in("package_id", ["corporate", "bundle"])
      .order("created_at", { ascending: false })
      .limit(1);

    const payment = payments?.[0];
    if (payment) {
      const provisioned = await provisionOrganisationFromPayment({
        payerName: payment.payer_name,
        email: payment.email,
        packageId: payment.package_id,
        userId: user.id,
      });
      if (provisioned.ok && "organisationId" in provisioned && provisioned.organisationId) {
        orgId = provisioned.organisationId;
      }
    }
  }

  // Free organisation plan: any signed-in account can open a workspace.
  if (!orgId) {
    const email = (user.email ?? "").trim().toLowerCase();
    const displayName =
      (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
      email.split("@")[0] ||
      "Organisation";
    const provisioned = await provisionOrganisationFromPayment({
      payerName: `${displayName} organisation`,
      email: email || user.id,
      packageId: "corporate",
      userId: user.id,
    });
    if (provisioned.ok && "organisationId" in provisioned && provisioned.organisationId) {
      orgId = provisioned.organisationId;
    }
  }

  if (!orgId) {
    return {
      ok: false,
      error: "Could not open a free organisation workspace for this account. Try again or contact support.",
      code: "no_org",
    };
  }

  const { data: org, error: orgError } = await supabase
    .from("organisations")
    .select("id, name, package_id, seat_limit, course_slot_limit")
    .eq("id", orgId)
    .single();

  if (orgError || !org) {
    return { ok: false, error: orgError?.message || "Organisation not found." };
  }

  return { ok: true, workspace: await buildWorkspace(org as OrgRow) };
}

async function buildWorkspace(org: OrgRow): Promise<OrganisationWorkspace> {
  const supabase = await createClient();
  const packageId = isStudyPackageId(org.package_id) ? org.package_id : "corporate";
  const pack = packageById(packageId);

  const [{ data: members }, { data: assignments }, { data: courses }] = await Promise.all([
    supabase
      .from("organisation_members")
      .select("id, full_name, email, job_role, status, user_id, created_at")
      .eq("organisation_id", org.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("organisation_assignments")
      .select("id, member_id, course_key, course_title")
      .eq("organisation_id", org.id),
    supabase.from("scorm_packages").select("id, title, lessons").order("created_at", { ascending: false }),
  ]);

  const memberRows = (members ?? []) as MemberRow[];
  const assignmentRows = (assignments ?? []) as AssignmentRow[];
  const userIds = memberRows.map((m) => m.user_id).filter(Boolean) as string[];

  const progressByUser = new Map<string, { avg: number; last: string }>();
  if (userIds.length) {
    const { data: progress } = await supabase
      .from("learner_progress")
      .select("user_id, progress, completed_at")
      .in("user_id", userIds);
    const grouped = new Map<string, number[]>();
    const lastMap = new Map<string, string>();
    for (const row of progress ?? []) {
      const list = grouped.get(row.user_id) ?? [];
      list.push(row.progress ?? 0);
      grouped.set(row.user_id, list);
      const stamp = row.completed_at || "";
      if (stamp && (!lastMap.get(row.user_id) || stamp > (lastMap.get(row.user_id) || ""))) {
        lastMap.set(row.user_id, String(stamp).slice(0, 10));
      }
    }
    grouped.forEach((values, userId) => {
      const avg = values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0;
      progressByUser.set(userId, { avg, last: lastMap.get(userId) || "—" });
    });
  }

  const assignmentsByMember = new Map<string, string[]>();
  for (const row of assignmentRows) {
    const list = assignmentsByMember.get(row.member_id) ?? [];
    list.push(row.course_key);
    assignmentsByMember.set(row.member_id, list);
  }

  const memberRecords: OrgMemberRecord[] = memberRows.map((m) => {
    const progress = m.user_id ? progressByUser.get(m.user_id) : undefined;
    return {
      id: m.id,
      fullName: m.full_name,
      email: m.email,
      jobRole: m.job_role,
      status: m.status,
      userId: m.user_id,
      assignedCourseIds: assignmentsByMember.get(m.id) ?? [],
      progressAvg: progress?.avg ?? 0,
      lastActive: progress?.last ?? (m.status === "invited" ? "—" : m.created_at.slice(0, 10)),
    };
  });

  const fromLibrary = ((courses ?? []) as { id: string; title: string; lessons: string[] | null }[]).map(
    (course) => ({
      id: course.id,
      title: plainTitle(course.title),
      category: "Library",
      minutes: Math.max(20, Math.round((course.lessons?.length || 4) * 12)),
    }),
  );
  const catalogue: OrgCourseOption[] = fromLibrary.length
    ? fromLibrary
    : publishedCourses.map((course) => ({
        id: course.id,
        title: plainTitle(course.title),
        category: "Library",
        minutes: Math.max(20, Math.round((course.lessons?.length || 4) * 12)),
      }));

  const activeSeats = memberRecords.filter((m) => m.status !== "paused").length;
  const assignmentsCount = memberRecords.reduce((sum, m) => sum + m.assignedCourseIds.length, 0);
  const progressed = memberRecords.filter((m) => m.progressAvg > 0);
  const avgProgress = progressed.length
    ? Math.round(progressed.reduce((sum, m) => sum + m.progressAvg, 0) / progressed.length)
    : 0;
  const seats = org.seat_limit;
  const courseCap = org.course_slot_limit;

  return {
    id: org.id,
    name: org.name,
    packageId,
    seatLimit: seats,
    courseSlotLimit: courseCap,
    packageLabel: `${pack.name} · ${pack.priceLabel}`,
    members: memberRecords,
    catalogue,
    insights: {
      activeSeats,
      invited: memberRecords.filter((m) => m.status === "invited").length,
      assignments: assignmentsCount,
      avgProgress,
      completedish: memberRecords.filter((m) => m.progressAvg >= 90).length,
      atRisk: memberRecords.filter(
        (m) => m.status === "active" && m.assignedCourseIds.length > 0 && m.progressAvg < 40,
      ).length,
      seatsRemaining: Math.max(0, seats - activeSeats),
      seatUsage: seats === 0 ? 0 : Math.min(100, Math.round((activeSeats / seats) * 100)),
      coursesRemaining: courseCap == null ? null : Math.max(0, courseCap - assignmentsCount),
    },
  };
}

/** Learner access via organisation assignment. */
export async function currentLearnerHasOrgAssignment(courseKey?: string) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user?.email) return false;

    const email = user.email.trim().toLowerCase();
    const { data: members } = await supabase
      .from("organisation_members")
      .select("id, status")
      .or(`user_id.eq.${user.id},email.ilike.${email}`)
      .neq("status", "paused");

    if (!members?.length) return false;
    if (!courseKey) return true;

    const ids = members.map((m) => m.id);
    const { data: assigned } = await supabase
      .from("organisation_assignments")
      .select("id")
      .in("member_id", ids)
      .eq("course_key", courseKey)
      .limit(1);
    return Boolean(assigned?.length);
  } catch {
    return false;
  }
}
