import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getCourseBySlug, courses } from "@/data/pft-courses";
import { CpdClaimsNotice, CpdMetaChips } from "@/components/marketing/cpd-claims-notice";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const instant = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  return {
    title: course?.title ?? "Course",
    description: course?.shortDescription,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return (
    <Section className="py-10 sm:py-14">
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--eb-navy)]">
          Home
        </Link>
        {" › "}
        <Link href="/courses" className="hover:text-[var(--eb-navy)]">
          Course Catalogue
        </Link>
        {" › "}
        {course.title}
      </nav>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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
        <h1 className="mt-4 font-heading text-3xl font-bold text-[var(--eb-navy)] sm:text-4xl">
          {course.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
          {course.description}
        </p>

        <CpdMetaChips course={course} />

        <h2 className="mt-10 font-heading text-xl font-bold text-[var(--eb-navy)]">
          Learning aims
        </h2>
        <ul className="mt-3 space-y-2 text-base text-slate-700">
          {course.learningAims.map((aim) => (
            <li key={aim} className="flex gap-2">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--eb-completed)]" />
              {aim}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-heading text-xl font-bold text-[var(--eb-navy)]">Modules</h2>
        <ol className="mt-3 space-y-3">
          {course.modules.map((module, index) => (
            <li
              key={module.id}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <p className="text-sm font-bold text-[var(--eb-navy)]">
                {index + 1}. {module.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {module.type} · {module.durationMin} min — {module.summary}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <CpdClaimsNotice course={course} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/student/learn/${course.slug}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
            )}
          >
            Start / continue course
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-[var(--eb-navy)] font-bold text-[var(--eb-navy)]",
            )}
          >
            Learner login
          </Link>
          <Link
            href="/cpd-certificates"
            className={cn(
              buttonVariants({ size: "lg", variant: "ghost" }),
              "font-bold text-[var(--eb-sky)]",
            )}
          >
            CPD guidance
          </Link>
        </div>
      </div>
    </Section>
  );
}
