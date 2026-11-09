import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, PlayCircle } from "lucide-react";
import { LearnerShell } from "@/components/dashboard/learner-shell";
import { CpdClaimsNotice } from "@/components/marketing/cpd-claims-notice";
import { formatCpdLabel } from "@/lib/legal/disclaimers";
import { getCourseBySlug } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  return { title: course?.title ?? "Course" };
}

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const access = await requirePortalAccess("student");
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const complete = course.status === "completed" || (course.progress ?? 0) >= 100;

  return (
    <LearnerShell email={access.email} name={access.name}>
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › Course Catalogue › {course.title}
      </nav>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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
        <h1 className="mt-3 font-heading text-2xl text-[var(--eb-navy)] sm:text-[1.75rem]">
          {course.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">{course.description}</p>

        <div className="mt-5">
          <p className="text-sm font-bold text-slate-500">Learning aims</p>
          <ul className="mt-2 space-y-1 text-base text-slate-700">
            {course.learningAims.map((aim) => (
              <li key={aim} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--eb-completed)]" />
                {aim}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-bold text-slate-600">Progress</span>
            <span className="font-bold text-[var(--eb-navy)]">{course.progress ?? 0}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[var(--eb-amber)]"
              style={{ width: `${course.progress ?? 0}%` }}
            />
          </div>
        </div>
      </section>

      <section className="mt-6 space-y-4">
        <h2 className="font-heading text-xl text-[var(--eb-navy)]">Learning modules</h2>
        {course.modules.map((module, index) => (
          <article
            key={module.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  Module {index + 1} · {module.type} · {module.durationMin} min
                </p>
                <h3 className="mt-1 font-heading text-lg text-[var(--eb-navy)]">
                  {module.title}
                </h3>
                <p className="mt-2 text-base text-slate-600">{module.summary}</p>
              </div>
              {module.type === "video" ? (
                <div className="flex size-14 items-center justify-center rounded-full bg-orange-50 text-[var(--eb-amber)]">
                  <PlayCircle className="size-8" aria-hidden />
                </div>
              ) : null}
            </div>
            {module.type === "video" ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                Controlled-play video (no autoplay). SCORM / MP4 content loads here after upload.
              </div>
            ) : null}
            {module.type === "quiz" ? (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                Knowledge check with no strict time lock — take the time you need.
              </div>
            ) : null}
            <button
              type="button"
              className={cn(
                buttonVariants(),
                "mt-4 border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
              )}
            >
              {index === course.modules.length - 1 ? "Finish module" : "Next module"}
            </button>
          </article>
        ))}
      </section>

      {complete ? (
        <section className="mt-8 space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h2 className="font-heading text-xl font-bold text-[var(--eb-completed)]">
            You have finished this course
          </h2>
          <p className="text-base font-bold text-emerald-950">{formatCpdLabel(course)}</p>
          <CpdClaimsNotice course={course} compact />
          <div className="flex flex-wrap gap-3">
            <Link
              href="/student/certificates"
              className={cn(
                buttonVariants({ size: "lg" }),
                "border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
              )}
            >
              Download Certificate & CPD Record
            </Link>
            <Link
              href="/student/dashboard"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-[var(--eb-navy)] font-bold text-[var(--eb-navy)]",
              )}
            >
              Return to Dashboard
            </Link>
          </div>
        </section>
      ) : null}
    </LearnerShell>
  );
}
