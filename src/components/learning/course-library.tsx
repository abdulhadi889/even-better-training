"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CourseAccessGate } from "@/components/learning/course-access-gate";
import { listMyProgress } from "@/lib/learning-records";
import type { ScormRecord } from "@/lib/scorm-library";

export function CourseLibrary({
  courses,
  error,
}: {
  courses: ScormRecord[];
  error: string | null;
}) {
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    listMyProgress()
      .then((rows) => {
        setProgress(Object.fromEntries(rows.map((row) => [row.courseKey, row.progress])));
      })
      .catch(() => setProgress({}));
  }, []);

  if (error) return <p className="mt-6 text-sm font-semibold text-rose-300">{error}</p>;

  return (
    <CourseAccessGate>
      {courses.length === 0 ? (
        <div className="portal-panel mt-6 px-6 py-14 text-center">
          <p className="font-heading text-2xl text-[#f4efe6]">No courses yet</p>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#cbbfae]">
            Courses appear here after an admin or trainer uploads a SCORM zip bundle.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {courses.map((course) => {
            const value = progress[`scorm:${course.id}`] ?? 0;
            return (
              <article key={course.id} className="portal-panel overflow-hidden">
                <div className="h-1 bg-gradient-to-r from-[#0f766e] via-[#d4a574] to-[#e4c39a]" />
                <div className="p-5 sm:p-6">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#e4c39a] uppercase">
                    {value >= 100 ? "Completed" : value > 0 ? "In progress" : "Ready to start"} ·{" "}
                    {course.lessons?.length ?? 0} modules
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
                    {value >= 100 ? "Review course" : "Start course"}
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
