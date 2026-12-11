import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, PlayCircle } from "lucide-react";
import { CompleteCourse } from "@/components/learning/complete-course";
import { getCourseBySlug } from "@/data/pft-courses";
import { requirePortalAccess } from "@/lib/portal-access";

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

  return (
    <>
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
                Controlled-play video (no autoplay). The lesson opens here after you start the course.
              </div>
            ) : null}
            {module.type === "quiz" ? (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                Knowledge check with no strict time lock — take the time you need.
              </div>
            ) : null}
          </article>
        ))}
      </section>

      <CompleteCourse
        courseKey={`catalogue:${course.slug}`}
        courseTitle={course.title}
        learnerName={access.name}
      />
    </>
  );
}
