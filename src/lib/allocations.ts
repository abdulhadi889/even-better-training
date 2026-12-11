import { publishedCourses } from "@/data/published-courses";
import { rolesFromMetadata } from "@/lib/auth/roles-from-user";
import { hasAnyRole } from "@/lib/permissions/roles";
import { plainTitle } from "@/lib/scorm-files";
import { createClient } from "@/lib/supabase/client";

export type CourseOption = { id: string; title: string };

export type AllocationRow = {
  id: string;
  organisationId: string;
  organisationName: string;
  memberId: string;
  name: string;
  email: string;
  kind: string;
  courseId: string;
  courseTitle: string;
  progress: number;
};

export type OrganisationOption = { id: string; name: string };

export type AllocationWorkspace = {
  staff: boolean;
  organisations: OrganisationOption[];
  courses: CourseOption[];
  allowedCourseIds: string[];
  rows: AllocationRow[];
};

type MemberRow = {
  id: string;
  organisation_id: string;
  full_name: string;
  email: string;
  job_role: string;
  user_id: string | null;
};

type AssignmentRow = {
  id: string;
  organisation_id: string;
  member_id: string;
  course_key: string;
  course_title: string;
};

function duplicate(message: string) {
  return /duplicate|unique/i.test(message);
}

export async function loadAllocationWorkspace(): Promise<AllocationWorkspace> {
  const supabase = createClient();
  // The portal layout has already verified the user; the local session avoids another round trip.
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) throw new Error("Sign in again.");

  const staff = hasAnyRole(rolesFromMetadata(user), ["admin", "super_admin", "support_agent"]);
  // Promise.resolve starts the query now, so it runs while organisations load.
  const coursesRequest = Promise.resolve(supabase.from("scorm_packages").select("id, title").order("title"));

  let organisations: OrganisationOption[] = [];
  if (staff) {
    const { data, error } = await supabase.from("organisations").select("id, name").order("name");
    if (error) throw new Error(error.message);
    organisations = (data ?? []).map((row) => ({ id: row.id as string, name: row.name as string }));
  } else {
    const { data, error } = await supabase
      .from("organisation_admins")
      .select("organisation_id")
      .eq("user_id", user.id);
    if (error) throw new Error(error.message);
    const ids = (data ?? []).map((row) => row.organisation_id as string);
    if (ids.length) {
      const { data: orgs, error: orgError } = await supabase.from("organisations").select("id, name").in("id", ids);
      if (orgError) throw new Error(orgError.message);
      organisations = (orgs ?? []).map((row) => ({ id: row.id as string, name: row.name as string }));
    }
  }

  const { data: courseRows } = await coursesRequest;
  const courses: CourseOption[] = courseRows?.length
    ? courseRows.map((row) => ({ id: row.id as string, title: plainTitle(row.title as string) }))
    : publishedCourses.map((course) => ({ id: course.id, title: course.title }));

  const orgIds = organisations.map((org) => org.id);
  if (!orgIds.length) {
    return { staff, organisations, courses, allowedCourseIds: staff ? courses.map((course) => course.id) : [], rows: [] };
  }

  const [{ data: members, error: memberError }, { data: assignments, error: assignmentError }] = await Promise.all([
    supabase
      .from("organisation_members")
      .select("id, organisation_id, full_name, email, job_role, user_id")
      .in("organisation_id", orgIds),
    supabase
      .from("organisation_assignments")
      .select("id, organisation_id, member_id, course_key, course_title")
      .in("organisation_id", orgIds),
  ]);
  if (memberError) throw new Error(memberError.message);
  if (assignmentError) throw new Error(assignmentError.message);

  const memberRows = (members ?? []) as MemberRow[];
  const assignmentRows = (assignments ?? []) as AssignmentRow[];
  const userIds = memberRows.map((member) => member.user_id).filter((id): id is string => Boolean(id));
  const progressByUser = new Map<string, Map<string, number>>();
  if (userIds.length) {
    const { data: progress } = await supabase
      .from("learner_progress")
      .select("user_id, course_key, progress")
      .in("user_id", userIds);
    for (const row of progress ?? []) {
      const map = progressByUser.get(row.user_id as string) ?? new Map<string, number>();
      map.set(row.course_key as string, row.progress as number);
      progressByUser.set(row.user_id as string, map);
    }
  }

  const orgName = new Map(organisations.map((org) => [org.id, org.name]));
  const memberById = new Map(memberRows.map((member) => [member.id, member]));
  const rows: AllocationRow[] = assignmentRows.map((assignment) => {
    const member = memberById.get(assignment.member_id);
    const progressMap = member?.user_id ? progressByUser.get(member.user_id) : undefined;
    const progress =
      progressMap?.get(`scorm:${assignment.course_key}`) ?? progressMap?.get(assignment.course_key) ?? 0;
    return {
      id: assignment.id,
      organisationId: assignment.organisation_id,
      organisationName: orgName.get(assignment.organisation_id) || "Organisation",
      memberId: assignment.member_id,
      name: member?.full_name || "Learner",
      email: member?.email || "",
      kind: member?.job_role || "Learner",
      courseId: assignment.course_key,
      courseTitle: plainTitle(assignment.course_title),
      progress,
    };
  });

  // Trainers may allocate courses that were given to their organisation (any assignment in the org).
  const allowedCourseIds = staff
    ? courses.map((course) => course.id)
    : [...new Set(assignmentRows.map((row) => row.course_key))];

  return { staff, organisations, courses, allowedCourseIds, rows };
}

async function ensureOrganisation(name: string, userId: string) {
  const supabase = createClient();
  const { data: created, error } = await supabase
    .from("organisations")
    .insert({ name, package_id: "corporate", seat_limit: 200 })
    .select("id, name")
    .single();
  if (error || !created) throw new Error(error?.message || "Could not create that organisation.");
  const admin = await supabase.from("organisation_admins").insert({
    organisation_id: created.id,
    user_id: userId,
  });
  if (admin.error && !duplicate(admin.error.message)) throw new Error(admin.error.message);
  return { id: created.id as string, name: created.name as string };
}

export async function allocateCourses(input: {
  organisationId: string;
  organisationName: string;
  email: string;
  fullName: string;
  kind: "student" | "trainer" | "organisation";
  courses: { id: string; title: string }[];
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Sign in again.");

  const staff = hasAnyRole(rolesFromMetadata(user), ["admin", "super_admin", "support_agent"]);
  let organisationId = input.organisationId;
  if (!organisationId) {
    const created = await ensureOrganisation(input.organisationName.trim() || "Organisation", user.id);
    organisationId = created.id;
  }

  const chosen = input.courses.filter((course) => course.id);
  if (!chosen.length) throw new Error("Choose at least one course.");

  if (!staff) {
    const workspace = await loadAllocationWorkspace();
    const blocked = chosen.find((course) => !workspace.allowedCourseIds.includes(course.id));
    if (blocked) throw new Error("That course is not allocated to your organisation yet.");
  }

  const email = input.email.trim().toLowerCase();
  const profile = await supabase.from("profiles").select("id").ilike("email", email).maybeSingle();
  const profileId = profile.error ? null : ((profile.data?.id as string | undefined) ?? null);

  if ((input.kind === "trainer" || input.kind === "organisation") && profileId && (staff || profileId === user.id)) {
    const admin = await supabase.from("organisation_admins").insert({
      organisation_id: organisationId,
      user_id: profileId,
    });
    if (admin.error && !duplicate(admin.error.message)) throw new Error(admin.error.message);
  }

  const existing = await supabase
    .from("organisation_members")
    .select("id")
    .eq("organisation_id", organisationId)
    .ilike("email", email)
    .maybeSingle();
  if (existing.error) throw new Error(existing.error.message);

  let memberId = existing.data?.id as string | undefined;
  const jobRole = input.kind === "student" ? "Learner" : input.kind === "trainer" ? "Trainer" : "Organisation";
  if (!memberId) {
    const inserted = await supabase
      .from("organisation_members")
      .insert({
        organisation_id: organisationId,
        user_id: profileId,
        full_name: input.fullName.trim() || email,
        email,
        job_role: jobRole,
        status: profileId ? "active" : "invited",
      })
      .select("id")
      .single();
    if (inserted.error || !inserted.data) throw new Error(inserted.error?.message || "Could not add that person.");
    memberId = inserted.data.id as string;
  } else if (profileId) {
    await supabase
      .from("organisation_members")
      .update({ user_id: profileId, status: "active", job_role: jobRole, full_name: input.fullName.trim() || email })
      .eq("id", memberId);
  }

  const assignedTitles: string[] = [];
  const already: string[] = [];
  for (const course of chosen) {
    const assigned = await supabase.from("organisation_assignments").insert({
      organisation_id: organisationId,
      member_id: memberId,
      course_key: course.id,
      course_title: course.title,
    });
    if (assigned.error && duplicate(assigned.error.message)) {
      already.push(course.title);
      continue;
    }
    if (assigned.error) throw new Error(assigned.error.message);
    assignedTitles.push(course.title);
  }
  if (!assignedTitles.length) {
    throw new Error("Those courses are already allocated to this person.");
  }
  return { organisationId, assignedTitles, already };
}
