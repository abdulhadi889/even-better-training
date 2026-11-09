import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getCourseBySlug, courses } from "@/data/pft-courses";
import { CpdClaimsNotice, CpdMetaChips } from "@/components/marketing/cpd-claims-notice";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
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
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow={course.category}
        title={course.title}
        description={course.description}
        ctas={[
          { href: `/student/learn/${course.slug}`, label: "Start / continue course" },
          { href: "/login", label: "Learner login", variant: "secondary" },
          { href: "/cpd-certificates", label: "CPD guidance", variant: "ghost" },
        ]}
      >
        <div className="flex flex-wrap gap-2">
          {course.accreditation.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-amber-200 uppercase ring-1 ring-white/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </PageHero>

      <Section tone="mist" className="pt-10 sm:pt-12">
        <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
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

        <Reveal>
          <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_30px_80px_-48px_rgba(26,54,93,0.4)] sm:p-8">
            <CpdMetaChips course={course} />

            <h2 className="mt-10 font-heading text-xl font-bold text-[var(--eb-navy)]">
              Learning aims
            </h2>
            <ul className="mt-4 space-y-3 text-base text-slate-700">
              {course.learningAims.map((aim) => (
                <li key={aim} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--eb-completed)]" />
                  {aim}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-heading text-xl font-bold text-[var(--eb-navy)]">Modules</h2>
            <ol className="mt-4 space-y-3">
              {course.modules.map((module, index) => (
                <li
                  key={module.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-4"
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
                  "hover-lift border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
                )}
              >
                Start / continue course
              </Link>
              <Link
                href="/courses"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-[var(--eb-navy)] font-bold text-[var(--eb-navy)]",
                )}
              >
                Back to catalogue
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
