import type { Metadata } from "next";
import Link from "next/link";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { courses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;
export const metadata: Metadata = { title: "My courses" };

export default async function MyCoursesPage() {
  const access = await requirePortalAccess("student");
  const mine = courses.filter((c) => c.status);

  return (
    <LearnerShell email={access.email} name={access.name}>
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › My Courses
      </nav>
      <h1 className="font-heading text-2xl text-[var(--eb-navy)]">My Courses</h1>
      <p className="mt-2 text-base text-slate-600">
        Your registered CPD and compliance courses.
      </p>

      <div className="mt-6 grid gap-4">
        {mine.map((course) => (
          <article
            key={course.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap gap-2">
                  {course.accreditation.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-[var(--eb-amber)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 font-heading text-xl text-[var(--eb-navy)]">
                  {course.title}
                </h2>
                <p className="mt-1 text-base text-slate-600">{course.category}</p>
              </div>
              <StatusBadge status={course.status ?? "not_started"} />
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[var(--eb-amber)]"
                style={{ width: `${course.progress ?? 0}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-slate-500">{course.progress ?? 0}% complete</p>
            <Link
              href={`/student/learn/${course.slug}`}
              className={cn(
                buttonVariants(),
                "mt-4 border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
              )}
            >
              {course.status === "completed" ? "Review course" : "Continue learning"}
            </Link>
          </article>
        ))}
      </div>
    </LearnerShell>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    completed: {
      label: "Completed",
      className: "bg-emerald-50 text-[var(--eb-completed)]",
    },
    in_progress: {
      label: "In progress",
      className: "bg-amber-50 text-[var(--eb-progress)]",
    },
    not_started: {
      label: "Not started",
      className: "bg-slate-100 text-[var(--eb-not-started)]",
    },
  };
  const tone = map[status] ?? map.not_started;
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-bold", tone.className)}>
      {tone.label}
    </span>
  );
}
