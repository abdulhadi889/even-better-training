import { revalidatePath } from "next/cache";
import { entitlementForPackage } from "@/config/org-packages";
import {
  getOrganisationForCurrentUser,
  organisationsReady,
  provisionOrganisationFromPayment,
} from "@/lib/organisations";
import { createClient, createServiceClient } from "@/lib/supabase/server";

function revalidateBusiness() {
  revalidatePath("/business/dashboard");
  revalidatePath("/business/people");
  revalidatePath("/business/training");
  revalidatePath("/business/reports");
}

async function requireOrgContext() {
  const ready = await organisationsReady();
  if (!ready) return { error: "Organisation database is not ready yet." } as const;

  const result = await getOrganisationForCurrentUser();
  if (!result.ok) return { error: result.error } as const;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Sign in required." } as const;

  return { workspace: result.workspace, user, supabase } as const;
}

export async function inviteOrganisationMember(input: {
  name: string;
  email: string;
  role: string;
}) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const role = input.role.trim() || "Carer";
  if (!name || !email) return { ok: false as const, error: "Name and email are required." };

  const activeSeats = ctx.workspace.members.filter((m) => m.status !== "paused").length;
  if (activeSeats >= ctx.workspace.seatLimit) {
    return { ok: false as const, error: "No seats left on this package. Pause someone or upgrade." };
  }

  const service = (await createServiceClient()) ?? ctx.supabase;
  const { data: profile } = await service.from("profiles").select("id").eq("email", email).maybeSingle();

  const { error } = await service.from("organisation_members").insert({
    organisation_id: ctx.workspace.id,
    full_name: name,
    email,
    job_role: role,
    status: "invited",
    user_id: profile?.id ?? null,
  });

  if (error) return { ok: false as const, error: error.message };

  // Prefer linking a student role so they can learn once invited.
  if (profile?.id) {
    const admin = await createServiceClient();
    const { data: studentRole } = await admin.from("roles").select("id").eq("name", "student").maybeSingle();
    if (studentRole?.id) {
      await admin.from("user_roles").upsert(
        { user_id: profile.id, role_id: studentRole.id },
        { onConflict: "user_id,role_id", ignoreDuplicates: true },
      );
    }
  }

  revalidateBusiness();
  return { ok: true as const };
}

export async function setOrganisationMemberStatus(memberId: string, status: "active" | "invited" | "paused") {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  if (status !== "paused") {
    const activeSeats = ctx.workspace.members.filter((m) => m.id !== memberId && m.status !== "paused").length;
    if (activeSeats >= ctx.workspace.seatLimit) {
      return { ok: false as const, error: "No seats left on this package." };
    }
  }

  const service = (await createServiceClient()) ?? ctx.supabase;
  const { error } = await service
    .from("organisation_members")
    .update({ status })
    .eq("id", memberId)
    .eq("organisation_id", ctx.workspace.id);

  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const };
}

export async function removeOrganisationMember(memberId: string) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const service = (await createServiceClient()) ?? ctx.supabase;
  const { error } = await service
    .from("organisation_members")
    .delete()
    .eq("id", memberId)
    .eq("organisation_id", ctx.workspace.id);

  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const };
}

export async function toggleOrganisationAssignment(memberId: string, courseId: string, courseTitle: string) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const member = ctx.workspace.members.find((m) => m.id === memberId);
  if (!member) return { ok: false as const, error: "Member not found." };

  const service = (await createServiceClient()) ?? ctx.supabase;
  const has = member.assignedCourseIds.includes(courseId);

  if (has) {
    const { error } = await service
      .from("organisation_assignments")
      .delete()
      .eq("member_id", memberId)
      .eq("course_key", courseId)
      .eq("organisation_id", ctx.workspace.id);
    if (error) return { ok: false as const, error: error.message };
  } else {
    const cap = ctx.workspace.courseSlotLimit;
    if (cap != null && ctx.workspace.insights.assignments >= cap) {
      return { ok: false as const, error: "Course assignment limit reached for this package." };
    }
    const { error } = await service.from("organisation_assignments").insert({
      organisation_id: ctx.workspace.id,
      member_id: memberId,
      course_key: courseId,
      course_title: courseTitle,
    });
    if (error) return { ok: false as const, error: error.message };
  }

  revalidateBusiness();
  return { ok: true as const };
}

export async function assignCoursesToMember(
  memberId: string,
  courses: { id: string; title: string }[],
) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const member = ctx.workspace.members.find((m) => m.id === memberId);
  if (!member) return { ok: false as const, error: "Member not found." };

  const fresh = courses.filter((course) => course.id && !member.assignedCourseIds.includes(course.id));
  if (!fresh.length) {
    return { ok: false as const, error: "Those courses are already assigned to this person." };
  }

  const cap = ctx.workspace.courseSlotLimit;
  if (cap != null && ctx.workspace.insights.assignments + fresh.length > cap) {
    const room = Math.max(0, cap - ctx.workspace.insights.assignments);
    return {
      ok: false as const,
      error: room
        ? `You can assign ${room} more course${room === 1 ? "" : "s"} on this plan.`
        : "Course assignment limit reached for this package.",
    };
  }

  const service = (await createServiceClient()) ?? ctx.supabase;
  const { error } = await service.from("organisation_assignments").insert(
    fresh.map((course) => ({
      organisation_id: ctx.workspace.id,
      member_id: memberId,
      course_key: course.id,
      course_title: course.title,
    })),
  );
  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const, assigned: fresh.length };
}

export async function assignCoursesToEmail(input: {
  name: string;
  email: string;
  courses: { id: string; title: string }[];
}) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const chosen = input.courses.filter((course) => course.id);
  if (!name || !email) return { ok: false as const, error: "Name and email are required." };
  if (!chosen.length) return { ok: false as const, error: "Tick at least one course." };

  const service = (await createServiceClient()) ?? ctx.supabase;
  let member = ctx.workspace.members.find((item) => item.email.toLowerCase() === email);

  if (!member) {
    const activeSeats = ctx.workspace.members.filter((item) => item.status !== "paused").length;
    if (activeSeats >= ctx.workspace.seatLimit) {
      return { ok: false as const, error: "No seats left on this package. Pause someone or upgrade." };
    }
    const { data: profile } = await service.from("profiles").select("id").eq("email", email).maybeSingle();
    const inserted = await service
      .from("organisation_members")
      .insert({
        organisation_id: ctx.workspace.id,
        full_name: name,
        email,
        job_role: "Learner",
        status: profile?.id ? "active" : "invited",
        user_id: profile?.id ?? null,
      })
      .select("id")
      .single();
    if (inserted.error || !inserted.data) {
      return { ok: false as const, error: inserted.error?.message || "Could not add that person." };
    }
    member = {
      id: inserted.data.id as string,
      fullName: name,
      email,
      jobRole: "Learner",
      status: profile?.id ? "active" : "invited",
      userId: profile?.id ?? null,
      assignedCourseIds: [],
      progressAvg: 0,
      lastActive: "—",
    };
  }

  const fresh = chosen.filter((course) => !member.assignedCourseIds.includes(course.id));
  if (!fresh.length) {
    return { ok: false as const, error: "Those courses are already assigned to this person." };
  }

  const cap = ctx.workspace.courseSlotLimit;
  if (cap != null && ctx.workspace.insights.assignments + fresh.length > cap) {
    const room = Math.max(0, cap - ctx.workspace.insights.assignments);
    return {
      ok: false as const,
      error: room
        ? `You can assign ${room} more course${room === 1 ? "" : "s"} on this plan.`
        : "Course assignment limit reached for this package.",
    };
  }

  const { error } = await service.from("organisation_assignments").insert(
    fresh.map((course) => ({
      organisation_id: ctx.workspace.id,
      member_id: member.id,
      course_key: course.id,
      course_title: course.title,
    })),
  );
  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const, assigned: fresh.length, memberId: member.id };
}

export async function assignCourseToAllActive(courseId: string, courseTitle: string) {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };

  const service = (await createServiceClient()) ?? ctx.supabase;
  const targets = ctx.workspace.members.filter(
    (m) => m.status !== "paused" && !m.assignedCourseIds.includes(courseId),
  );
  const cap = ctx.workspace.courseSlotLimit;
  const room = cap == null ? targets.length : Math.max(0, cap - ctx.workspace.insights.assignments);
  const slice = targets.slice(0, room);

  if (!slice.length) {
    return { ok: false as const, error: "No seats left to assign, or everyone already has this course." };
  }

  const { error } = await service.from("organisation_assignments").insert(
    slice.map((m) => ({
      organisation_id: ctx.workspace.id,
      member_id: m.id,
      course_key: courseId,
      course_title: courseTitle,
    })),
  );
  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const };
}

export async function setOrganisationPackage(packageId: "single" | "bundle" | "corporate") {
  const ctx = await requireOrgContext();
  if ("error" in ctx) return { ok: false as const, error: ctx.error };
  const entitlement = entitlementForPackage(packageId);
  const service = (await createServiceClient()) ?? ctx.supabase;
  const { error } = await service
    .from("organisations")
    .update({
      package_id: packageId,
      seat_limit: entitlement.seats,
      course_slot_limit: entitlement.courseSlots === "unlimited" ? null : entitlement.courseSlots,
      updated_at: new Date().toISOString(),
    })
    .eq("id", ctx.workspace.id);
  if (error) return { ok: false as const, error: error.message };
  revalidateBusiness();
  return { ok: true as const };
}

export async function bootstrapOrganisationFromPayment() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user?.email) return { ok: false as const, error: "Sign in required." };

  const email = user.email.trim().toLowerCase();
  const { data: payments } = await supabase
    .from("payment_proofs")
    .select("payer_name, email, package_id")
    .eq("status", "approved")
    .ilike("email", email)
    .in("package_id", ["corporate", "bundle"])
    .order("created_at", { ascending: false })
    .limit(1);

  const payment = payments?.[0];
  const displayName =
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
    email.split("@")[0] ||
    "Organisation";

  const result = await provisionOrganisationFromPayment({
    payerName: payment?.payer_name || `${displayName} organisation`,
    email: payment?.email || email,
    packageId: payment?.package_id || "corporate",
    userId: user.id,
  });
  if (!result.ok) return { ok: false as const, error: result.error };

  const service = await createServiceClient();
  if (service && "organisationId" in result && result.organisationId) {
    await service.from("organisation_admins").upsert({
      organisation_id: result.organisationId,
      user_id: user.id,
    });
  }

  revalidateBusiness();
  return { ok: true as const };
}

export { provisionOrganisationFromPayment };
