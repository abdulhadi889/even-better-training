"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { catalogueFilters, courses } from "@/data/pft-courses";
import type { CourseFilter } from "@/types/course";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CatalogueFilters() {
  const [filter, setFilter] = useState<CourseFilter>("all");
  const visible = useMemo(
    () =>
      filter === "all"
        ? courses
        : courses.filter((course) => course.categorySlug === filter),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Course filters">
        {catalogueFilters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            onClick={() => setFilter(item.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-bold transition",
              filter === item.id
                ? "bg-[var(--eb-amber)] text-white shadow-md shadow-amber-900/15"
                : "bg-white text-[var(--eb-navy)] ring-1 ring-slate-200 hover:bg-orange-50",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((course) => (
          <article
            key={course.id}
            className="hover-lift group rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)]"
          >
            <div className="flex flex-wrap gap-2">
              {course.accreditation.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[var(--eb-amber)] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-[var(--eb-navy)] transition group-hover:text-[var(--eb-sky)]">
              {course.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              {course.shortDescription}
            </p>
            <p className="mt-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
              {course.durationHours} CPD hours · {course.durationHours} CPD points (indicative)
            </p>
            <StatusLabel status={course.status ?? "not_started"} />
            <Link
              href={`/courses/${course.slug}`}
              className={cn(
                buttonVariants(),
                "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
              )}
            >
              View course
            </Link>
          </article>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-8 rounded-[1.75rem] border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="font-heading text-xl font-bold text-[var(--eb-navy)]">
            No courses in this area yet
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Try another training category or view the full catalogue.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(
              buttonVariants(),
              "mt-6 border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
            )}
          >
            Show all courses
          </button>
        </div>
      ) : (
        <p className="mt-8 text-center text-sm text-slate-500">
          Showing {visible.length} CPD / care training courses
        </p>
      )}
    </div>
  );
}

function StatusLabel({ status }: { status: string }) {
  const label =
    status === "completed"
      ? "Completed"
      : status === "in_progress"
        ? "In progress"
        : "Not started";
  const className =
    status === "completed"
      ? "text-[var(--eb-completed)]"
      : status === "in_progress"
        ? "text-[var(--eb-progress)]"
        : "text-[var(--eb-not-started)]";
  return <p className={cn("mt-3 text-sm font-bold", className)}>{label}</p>;
}
