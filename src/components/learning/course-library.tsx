"use client";

import Link from "next/link";
import { CourseAccessGate } from "@/components/learning/course-access-gate";
import { useLearnerCourseAccess } from "@/lib/learner-access";
import type { ScormRecord } from "@/lib/scorm-library";

export function CourseLibrary({
  courses,
  error,
  catalogue = false,
}: {
  courses: ScormRecord[];
  error: string | null;
  catalogue?: boolean;
}) {
  const access = useLearnerCourseAccess(courses);
  const progress = access.progress;
  const visible = access.staff ? courses : catalogue ? access.extra : access.assigned;

  if (error) return <p className="mt-6 text-sm font-semibold text-rose-300">{error}</p>;
  if (!access.ready) return <p className="mt-6 text-sm text-[#cbbfae]">Loading your courses…</p>;

  return (
    <CourseAccessGate>
      {!access.staff && !catalogue && access.assigned.length === 0 ? (
        <div className="portal-panel mt-6 px-6 py-14 text-center">
          <p className="font-heading text-2xl text-[#f4efe6]">No courses allocated yet</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#cbbfae]">
            You will see a course here when an admin or your organisation allocates it to you.
          </p>
        </div>
      ) : null}
      {!access.staff && catalogue && access.extra.length === 0 ? (
        <div className="portal-panel mt-6 px-6 py-14 text-center">
          <p className="font-heading text-2xl text-[#f4efe6]">
            {access.assigned.length === 0 ? "No courses allocated yet" : "Finish your allocated courses first"}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#cbbfae]">
            {access.assigned.length === 0
              ? "Other courses open here after your allocated courses are complete."
              : "Complete every course allocated to you, then you can enrol in the rest of the catalogue."}
          </p>
        </div>
      ) : null}
      {visible.length === 0 ? null : (
        <div className="mt-6 grid gap-4">
          {visible.map((course) => {
            const value = progress[`scorm:${course.id}`] ?? progress[course.id] ?? 0;
            return (
              <article key={course.id} className="portal-panel overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#e4c39a] uppercase">
                    {value >= 100 ? "Completed" : value > 0 ? "In progress" : "Ready to start"} ·{" "}
                    {course.lessons?.length ?? 0} {course.lessons?.length === 1 ? "module" : "modules"}
                  </p>
                  <h2 className="mt-3 font-heading text-2xl text-[#f4efe6]">{course.title}</h2>
                  {course.description ? (
                    <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-relaxed text-[#cbbfae]">
                      {course.description}
                    </p>
                  ) : null}
                  <div className="mt-5">
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#d4a574] to-[#e4c39a]"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold tracking-wide text-[#cbbfae] uppercase">
                      {value}% complete
                    </p>
                  </div>
                  <Link
                    href={`/student/learn/package/${course.id}`}
                    prefetch
                    className="btn-gold mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-bold"
                  >
                    {catalogue && !access.staff ? "Enrol" : value >= 100 ? "Review course" : "Start course"}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </CourseAccessGate>
  );
}
