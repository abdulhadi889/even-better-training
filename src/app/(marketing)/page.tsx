import Link from "next/link";
import { brand } from "@/config/brand";
import { getPopularCourses } from "@/data/pft-courses";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const popular = getPopularCourses().slice(0, 4);

  return (
    <div className="pft-page-enter">
      <PageHero
        fullBleed
        showBrandMark
        tone="navy"
        title={
          <>
            Skills for employment.
            <span className="mt-2 block text-amber-300">Training that opens doors.</span>
          </>
        }
        description={brand.heroSubheadline}
        ctas={[
          { href: "/courses", label: "Browse CPD courses" },
          { href: "/login", label: "Learner login", variant: "secondary" },
          { href: "/cpd-certificates", label: "What certificates mean", variant: "ghost" },
        ]}
      >
        <div className="w-full max-w-md rounded-[1.75rem] border border-white/15 bg-white/10 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-md sm:p-7">
          <p className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">
            Built for Greater Manchester
          </p>
          <ul className="mt-5 space-y-4 text-base text-white/90">
            {[
              "Clear CPD hours & points on every course",
              "Skills for Care–aligned care topics (not Care Certificate award)",
              "SCORM uploads from partner suppliers",
              "Accessible, low eye-strain learner experience",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <Section tone="mist">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-[var(--eb-amber)] uppercase">
                Featured learning
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-[var(--eb-navy)] sm:text-4xl">
                Featured CPD courses
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Employability, social care, childcare, mandatory compliance, and wellbeing —
                ready for Jobcentre-referred learners and care-provider staff.
              </p>
            </div>
            <Link
              href="/courses"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "hover-lift border-[var(--eb-navy)] font-bold text-[var(--eb-navy)]",
              )}
            >
              View full catalogue
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {popular.map((course, index) => (
            <Reveal key={course.id} delayMs={index * 80}>
              <article className="hover-lift group h-full rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(26,54,93,0.35)]">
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
                <h3 className="mt-4 font-heading text-2xl font-bold text-[var(--eb-navy)] transition group-hover:text-[var(--eb-sky)]">
                  {course.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {course.shortDescription}
                </p>
                <p className="mt-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
                  {course.durationHours} CPD hours · {course.durationHours} CPD points
                </p>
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
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="contrast" className="overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
          <div className="pft-mesh absolute inset-0" />
        </div>
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
              For employers
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Train teams with clear progress and CPD records
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Invite staff, assign programmes, and monitor completion from the Employer Portal —
              with certificates that state exactly what they do and do not prove.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/corporate"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-white hover:bg-amber-600",
                )}
              >
                Explore employer training
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/40 bg-transparent font-bold text-white hover:bg-white/10",
                )}
              >
                Talk to us
              </Link>
            </div>
          </Reveal>
          <Reveal delayMs={120}>
            <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md">
              <ul className="space-y-4 text-white/90">
                {[
                  "Bulk invitations and assigned programmes",
                  "Completion tracking for care providers",
                  "CPD-aware certificate language for audits",
                ].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
