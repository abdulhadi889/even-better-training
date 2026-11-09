import Link from "next/link";
import { brand } from "@/config/brand";
import { getPopularCourses } from "@/data/pft-courses";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { SceneCanvas } from "@/components/motion/scene-canvas";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const popular = getPopularCourses().slice(0, 4);

  return (
    <div className="pft-page-enter">
      <PageHero
        fullBleed
        showBrandMark
        scene="hero"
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
        <div className="glass-panel w-full max-w-md rounded-[1.75rem] p-6 sm:p-7">
          <p className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">
            Built for Greater Manchester
          </p>
          <ul className="mt-5 space-y-4 text-base text-slate-200">
            {[
              "Clear CPD hours & points on every course",
              "Skills for Care–aligned care topics (not Care Certificate award)",
              "SCORM uploads from partner suppliers",
              "Accessible, high-contrast learner experience",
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
        <div data-animate="fade-up" className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
              Featured learning
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Featured CPD courses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Employability, social care, childcare, mandatory compliance, and wellbeing — ready
              for Jobcentre-referred learners and care-provider staff.
            </p>
          </div>
          <Link
            href="/courses"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-white/25 bg-white/5 font-bold text-white hover:bg-white/10",
            )}
          >
            View full catalogue
          </Link>
        </div>

        <div data-animate="stagger" className="grid gap-5 md:grid-cols-2">
          {popular.map((course) => (
            <article
              key={course.id}
              className="hover-lift group glass-panel h-full rounded-[1.5rem] p-6"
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
              <h3 className="mt-4 font-heading text-2xl font-bold text-white transition group-hover:text-amber-200">
                {course.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                {course.shortDescription}
              </p>
              <p className="mt-4 text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">
                {course.durationHours} CPD hours · {course.durationHours} CPD points
              </p>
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
      </Section>

      <section className="relative overflow-hidden border-y border-white/10 py-20">
        <SceneCanvas variant="section" className="opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div data-animate="fade-up">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
              For employers
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Train teams with clear progress and CPD records
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Invite staff, assign programmes, and monitor completion from the Employer Portal —
              with certificates that state exactly what they do and do not prove.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/corporate"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
                )}
              >
                Explore employer training
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/30 bg-white/5 font-bold text-white hover:bg-white/10",
                )}
              >
                Talk to us
              </Link>
            </div>
          </div>
          <div data-animate="fade-up" className="glass-panel rounded-[1.75rem] p-6">
            <ul className="space-y-4 text-slate-200">
              {[
                "Bulk invitations and assigned programmes",
                "Completion tracking for care providers",
                "CPD-aware certificate language for audits",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
