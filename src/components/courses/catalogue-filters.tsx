"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { publishedCourses } from "@/data/published-courses";
import { listCloudScormPackages } from "@/lib/scorm-cloud";
import { formatCourseSize, type ScormRecord } from "@/lib/scorm-library";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CatalogueFilters() {
  const [courses, setCourses] = useState<ScormRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let live = true;
    listCloudScormPackages()
      .then((rows) => {
        if (!live) return;
        setCourses(rows.length > 0 ? rows : publishedCourses);
        setError(null);
      })
      .catch((cause) => {
        if (!live) return;
        setCourses([]);
        setError(cause instanceof Error ? cause.message : "Courses could not be loaded.");
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, []);

  if (loading) {
    return <p className="text-center text-sm text-slate-400">Loading course library…</p>;
  }

  if (error) {
    return <p className="text-center text-sm font-semibold text-rose-300">{error}</p>;
  }

  if (courses.length === 0) {
    return (
      <div className="glass-panel rounded-[1.75rem] border-dashed px-6 py-14 text-center">
        <p className="font-heading text-xl font-bold text-white">No courses yet</p>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
          Previous catalogue courses have been removed. New courses must be uploaded as a SCORM
          zip bundle from the Admin or Trainer SCORM library.
        </p>
        <Link
          href="/admin/scorm"
          className={cn(
            buttonVariants(),
            "mt-6 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
          )}
        >
          Upload a course bundle
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="grid min-h-[28rem] gap-5 md:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.id}
            className="group glass-panel rounded-[1.5rem] p-6 transition-colors"
          >
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-amber-400/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-300 uppercase ring-1 ring-amber-400/30">
                SCORM {course.scormVersion || "1.2"}
              </span>
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-300 uppercase ring-1 ring-white/15">
                {formatCourseSize(course.size)}
              </span>
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-white transition group-hover:text-amber-200">
              {course.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-400">
              {course.description || "SCORM course bundle ready to start after enrolment."}
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
              {course.lessons?.length ?? 0} modules · Bundle package
            </p>
            <Link
              href={`/student/learn/package/${course.id}`}
              className={cn(
                buttonVariants(),
                "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
              )}
            >
              Open course
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Showing {courses.length} uploaded course {courses.length === 1 ? "bundle" : "bundles"}
      </p>
    </div>
  );
}
