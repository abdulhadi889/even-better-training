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
                ? "bg-[var(--eb-amber)] text-slate-950 shadow-md shadow-amber-500/20"
                : "bg-white/5 text-slate-200 ring-1 ring-white/15 hover:bg-white/10",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div data-animate="stagger" className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((course) => (
          <article
            key={course.id}
            className="hover-lift group glass-panel rounded-[1.5rem] p-6"
          >
            <div className="flex flex-wrap gap-2">
              {course.accreditation.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-amber-400/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-amber-300 uppercase ring-1 ring-amber-400/30"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-white transition group-hover:text-amber-200">
              {course.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-400">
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
                "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
              )}
            >
              View course
            </Link>
          </article>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="glass-panel mt-8 rounded-[1.75rem] border-dashed px-6 py-14 text-center">
          <p className="font-heading text-xl font-bold text-white">No courses in this area yet</p>
          <p className="mt-2 text-sm text-slate-400">
            Try another training category or view the full catalogue.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(
              buttonVariants(),
              "mt-6 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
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
      ? "text-teal-300"
      : status === "in_progress"
        ? "text-amber-300"
        : "text-slate-500";
  return <p className={cn("mt-3 text-sm font-bold", className)}>{label}</p>;
}
