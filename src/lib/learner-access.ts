import { useEffect, useRef, useState } from "react";
import { publishedCourses } from "@/data/published-courses";
import { rolesFromMetadata } from "@/lib/auth/roles-from-user";
import { listMyProgress } from "@/lib/learning-records";
import { hasAnyRole } from "@/lib/permissions/roles";
import { plainTitle } from "@/lib/scorm-files";
import type { ScormRecord } from "@/lib/scorm-library";
import { createClient } from "@/lib/supabase/client";

export type LearnerCourseAccess = {
  ready: boolean;
  staff: boolean;
  assigned: ScormRecord[];
  extra: ScormRecord[];
  progress: Record<string, number>;
};

const empty: LearnerCourseAccess = {
  ready: false,
  staff: false,
  assigned: [],
  extra: [],
  progress: {},
};

function courseForKey(key: string, title: string, catalogue: ScormRecord[]): ScormRecord {
  return (
    catalogue.find((course) => course.id === key) ??
    publishedCourses.find((course) => course.id === key) ?? {
      id: key,
      title: plainTitle(title) || "Allocated course",
      description: "",
      fileName: "",
      size: 0,
      uploadedAt: "",
    }
  );
}

function progressValue(progress: Record<string, number>, courseId: string) {
  return progress[`scorm:${courseId}`] ?? progress[courseId] ?? 0;
}

async function assignmentsForLearner(userId: string, email: string) {
  const supabase = createClient();
  const normalised = email.trim().toLowerCase();
  let membersQuery = supabase.from("organisation_members").select("id").eq("user_id", userId);
  const byUser = await membersQuery;
  const memberIds = new Set((byUser.data ?? []).map((row) => row.id as string));

  if (normalised) {
    const byEmail = await supabase
      .from("organisation_members")
      .select("id")
      .ilike("email", normalised);
    for (const row of byEmail.data ?? []) memberIds.add(row.id as string);
  }

  if (!memberIds.size) return [];

  const { data, error } = await supabase
    .from("organisation_assignments")
    .select("course_key, course_title")
    .in("member_id", [...memberIds]);
  if (error) throw new Error(error.message);
  return data ?? [];
}

export function useLearnerCourseAccess(catalogue: ScormRecord[]): LearnerCourseAccess {
  const [access, setAccess] = useState<LearnerCourseAccess>(empty);
  const catalogueRef = useRef(catalogue);
  catalogueRef.current = catalogue;
  const catalogueKey = catalogue.map((course) => course.id).join("\n");

  useEffect(() => {
    const catalogue = catalogueRef.current;
    let active = true;
    async function load() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        const roles = rolesFromMetadata(user);
        const staff = hasAnyRole(roles, ["admin", "super_admin"]);
        const rows = await listMyProgress().catch(() => []);
        const progress = Object.fromEntries(rows.map((row) => [row.courseKey, row.progress]));

        if (!user) {
          if (active) setAccess({ ready: true, staff: false, assigned: [], extra: [], progress });
          return;
        }
        if (staff) {
          if (active) {
            setAccess({ ready: true, staff: true, assigned: catalogue, extra: [], progress });
          }
          return;
        }

        const assignmentRows = await assignmentsForLearner(user.id, user.email ?? "");
        const seen = new Set<string>();
        const assigned: ScormRecord[] = [];
        for (const row of assignmentRows) {
          const key = String(row.course_key || "");
          if (!key || seen.has(key)) continue;
          seen.add(key);
          assigned.push(courseForKey(key, String(row.course_title || ""), catalogue));
        }
        const finished =
          assigned.length > 0 && assigned.every((course) => progressValue(progress, course.id) >= 100);
        const pool = catalogue.length ? catalogue : publishedCourses;
        const extra = finished ? pool.filter((course) => !seen.has(course.id)) : [];
        if (active) setAccess({ ready: true, staff: false, assigned, extra, progress });
      } catch {
        if (active) setAccess({ ready: true, staff: false, assigned: [], extra: [], progress: {} });
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [catalogueKey]);

  return access;
}

/** Students may open allocated courses only; other catalogue courses unlock after those are complete. */
export function studentMayOpen(access: LearnerCourseAccess, courseId: string) {
  if (!access.ready) return false;
  if (access.staff) return true;
  if (access.assigned.some((course) => course.id === courseId)) return true;
  return access.extra.some((course) => course.id === courseId);
}
