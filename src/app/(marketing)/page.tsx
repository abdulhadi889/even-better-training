import Link from "next/link";
import Image from "next/image";
import { brand } from "@/config/brand";
import { getPopularCourses } from "@/data/pft-courses";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const popular = getPopularCourses().slice(0, 4);

  return (
    <>
      <section className="border-b border-slate-200 bg-[var(--eb-navy)] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <Image
              src={brand.logoSrc}
              alt={`${brand.name} logo`}
              width={88}
              height={88}
              className="mb-6 size-20 rounded-full object-cover ring-4 ring-white/30"
              priority
            />
            <p className="text-sm font-bold tracking-wide text-amber-300 uppercase">
              {brand.legalName}
            </p>
            <h1 className="mt-3 font-heading text-4xl leading-tight sm:text-5xl">
              {brand.name}
            </h1>
            <p className="mt-3 text-lg text-white/90">{brand.tagline}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85">
              {brand.heroSubheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600",
                )}
              >
                Browse CPD courses
              </Link>
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/50 bg-transparent text-lg font-bold text-white hover:bg-white/10",
                )}
              >
                Learner login
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-6 backdrop-blur-sm">
            <h2 className="font-heading text-2xl font-bold">Built for Greater Manchester</h2>
            <ul className="mt-4 space-y-3 text-base text-white/90">
              <li>Clear CPD hours & points on every course</li>
              <li>Skills for Care–aligned care topics (not Care Certificate award)</li>
              <li>SCORM uploads from partner course suppliers</li>
              <li>Accessible, low eye-strain learner experience</li>
            </ul>
            <Link
              href="/cpd-certificates"
              className="mt-5 inline-block text-sm font-bold text-amber-300 underline underline-offset-2 hover:text-amber-200"
            >
              What our certificates mean
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(180deg,#f7f9fc_0%,#ffffff_55%,#fff7ed_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-3xl font-bold text-[var(--eb-navy)]">
            Featured CPD courses
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Employability, social care, childcare, mandatory compliance, and wellbeing — ready for
            Jobcentre-referred learners and care-provider staff. Each course lists indicative CPD
            hours and points.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {popular.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[var(--eb-amber)]/40 hover:shadow-md"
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
                <h3 className="mt-3 font-heading text-xl font-bold text-[var(--eb-navy)]">
                  {course.title}
                </h3>
                <p className="mt-2 text-base text-slate-600">{course.shortDescription}</p>
                <p className="mt-3 text-xs font-bold tracking-wide text-slate-500 uppercase">
                  {course.durationHours} CPD hours · {course.durationHours} CPD points
                </p>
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
        </div>
      </section>
    </>
  );
}
