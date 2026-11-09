import type { Metadata } from "next";
import Link from "next/link";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { brand } from "@/config/brand";
import { courses, getCompletedCourses, getLearnerCourses } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;
export const metadata: Metadata = { title: "Learner dashboard" };

export default async function StudentDashboardPage() {
  const access = await requirePortalAccess("student");
  const inProgress = getLearnerCourses().filter((c) => c.status === "in_progress");
  const completed = getCompletedCourses();
  const resume = inProgress[0] ?? courses[0];
  const recommended = courses.filter((c) => c.status === "not_started").slice(0, 3);

  return (
    <LearnerShell email={access.email} name={access.name}>
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › Dashboard
      </nav>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="font-heading text-2xl text-[var(--eb-navy)] sm:text-[1.75rem]">
          Welcome, {access.name}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Continue your CPD training with {brand.shortName}. Certificates confirm course
          completion for your CPD record.
        </p>
        <Link
          href={`/student/learn/${resume.slug}`}
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-5 border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
          )}
        >
          Resume last course
        </Link>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Courses in progress" value={String(inProgress.length)} tone="progress" />
        <StatCard label="Completed" value={String(completed.length)} tone="completed" />
        <StatCard
          label="Certificates ready"
          value={String(completed.length)}
          tone="completed"
        />
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl text-[var(--eb-navy)]">Recommended for you</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {recommended.map((course) => (
            <article
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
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
              <h3 className="mt-3 font-heading text-lg text-[var(--eb-navy)]">{course.title}</h3>
              <p className="mt-2 text-base text-slate-600">{course.shortDescription}</p>
              <Link
                href={`/courses/${course.slug}`}
                className={cn(
                  buttonVariants(),
                  "mt-4 border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
                )}
              >
                View course
              </Link>
            </article>
          ))}
        </div>
      </section>
    </LearnerShell>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "completed" | "progress" | "not-started";
}) {
  const color =
    tone === "completed"
      ? "text-[var(--eb-completed)]"
      : tone === "progress"
        ? "text-[var(--eb-progress)]"
        : "text-[var(--eb-not-started)]";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-bold text-slate-500">{label}</p>
      <p className={cn("mt-2 font-heading text-3xl", color)}>{value}</p>
    </div>
  );
}
