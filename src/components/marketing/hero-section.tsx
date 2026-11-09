import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { brand } from "@/config/brand";
import { buttonVariants } from "@/components/ui/button";
import { HeroVideo } from "@/components/marketing/hero-video";
import { cn } from "@/lib/utils";

const floatingCourses = [
  {
    title: "Leadership Fundamentals",
    meta: "6h · Intermediate",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    delay: "0s",
  },
  {
    title: "Cyber Awareness",
    meta: "2.5h · Beginner",
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    delay: "0.35s",
  },
  {
    title: "Health & Safety",
    meta: "4h · Beginner",
    gradient: "from-teal-400 via-emerald-500 to-cyan-600",
    delay: "0.7s",
  },
];

export function HeroSection() {
  return (
    <section className="hero-stage relative overflow-hidden">
      <div className="hero-mesh absolute inset-0 opacity-70" aria-hidden />
      <div className="hero-orbs absolute inset-0" aria-hidden>
        <span className="hero-orb hero-orb-a" />
        <span className="hero-orb hero-orb-b" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-24">
        <div className="hero-copy relative z-10">
          <p className="hero-brand-mark mb-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="hero-brand-gradient bg-clip-text text-transparent">
              Positive Futures
            </span>
            <span className="mt-1 block text-2xl font-semibold tracking-wide text-white/90 sm:text-3xl">
              Training
            </span>
          </p>

          <p className="hero-pill mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-200 uppercase backdrop-blur-sm">
            <Sparkles className="size-3.5 text-amber-300" />
            Building brighter futures through skills &amp; employment
          </p>

          <h1 className="font-heading max-w-[14ch] text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[3.45rem]">
            Build Your Skills.{" "}
            <span className="hero-headline-gradient bg-clip-text text-transparent">
              Unlock Your Potential.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-sky-50/95 sm:text-lg">
            {brand.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/courses"
              className={cn(
                buttonVariants({ size: "lg" }),
                "anim-button hero-cta-primary h-12 border-0 bg-[var(--eb-amber)] px-6 text-base font-semibold text-[var(--eb-navy)] shadow-[0_12px_40px_rgba(234,179,8,0.4)] hover:bg-amber-300",
              )}
            >
              Browse courses
              <ArrowRight className="size-4" />
            </Link>
            <a
              href="#hero-video"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-12 border-white/45 bg-white/10 px-6 text-base text-white backdrop-blur-sm hover:bg-white/20",
              )}
            >
              Watch intro
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/90">
            {[
              { label: "Video learning", tone: "bg-sky-400" },
              { label: "Assessments", tone: "bg-emerald-400" },
              { label: "Certificates", tone: "bg-amber-400" },
            ].map((item, index) => (
              <span
                key={item.label}
                className="hero-chip inline-flex items-center gap-2 rounded-full bg-black/20 px-3 py-1.5"
                style={{ animationDelay: `${0.45 + index * 0.08}s` }}
              >
                <span className={cn("hero-chip-dot size-2 rounded-full", item.tone)} />
                {item.label}
              </span>
            ))}
          </div>

          <p className="mt-6 text-sm text-sky-100/80">{brand.poweredBy}</p>
        </div>

        <div id="hero-video" className="hero-visual relative mx-auto w-full max-w-md scroll-mt-28 lg:max-w-none">
          <div
            className="absolute -inset-6 rounded-[2rem] bg-[conic-gradient(from_180deg_at_50%_50%,#eab30844,#38bdf844,#14b8a644,#fb718544,#eab30844)] blur-2xl"
            aria-hidden
          />
          <div className="hero-glow absolute inset-[10%] rounded-full bg-sky-400/20 blur-3xl" aria-hidden />

          <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-square">
            <HeroVideo />

            {floatingCourses.map((course, index) => (
              <div
                key={course.title}
                className={cn(
                  "hero-float absolute z-30 w-[58%] overflow-hidden rounded-2xl border border-white/20 bg-[#071a2e] p-3 shadow-[0_16px_40px_rgba(2,6,23,0.45)] sm:w-[52%]",
                  index === 0 && "hero-float-a top-[3%] -left-[2%] sm:-left-[6%]",
                  index === 1 && "hero-float-b top-[34%] -right-[4%] sm:-right-[8%]",
                  index === 2 && "hero-float-c bottom-[14%] left-[4%] sm:left-[0%]",
                )}
                style={{ animationDelay: course.delay }}
              >
                <div
                  className={cn(
                    "hero-course-thumb mb-2.5 h-14 overflow-hidden rounded-xl bg-gradient-to-br sm:h-[4.5rem]",
                    course.gradient,
                  )}
                />
                <p className="hero-ui-title text-[13px] text-white sm:text-sm">
                  {course.title}
                </p>
                <p className="hero-ui-meta mt-1 text-[11px] text-sky-100/80 sm:text-xs">
                  {course.meta}
                </p>
              </div>
            ))}

            <div className="hero-float hero-float-a absolute top-[16%] right-[2%] z-40 flex items-center gap-2.5 rounded-2xl border border-amber-200/70 bg-[#f5c518] px-3.5 py-2.5 text-[#041e36] shadow-[0_12px_28px_rgba(234,179,8,0.35)] sm:right-[0%]">
              <Award className="size-5 shrink-0 text-[#041e36]" strokeWidth={2.25} />
              <div className="min-w-0">
                <p className="hero-ui-label text-[10px] text-[#041e36]/80">Certificate</p>
                <p className="hero-ui-title mt-0.5 text-[12px] text-[#041e36] sm:text-[13px]">
                  Ready to claim
                </p>
              </div>
            </div>

            <div
              className="hero-float hero-float-b absolute bottom-[36%] right-[0%] z-40 flex items-center gap-2 rounded-2xl border border-emerald-200/40 bg-[#059669] px-3.5 py-2.5 text-white shadow-lg"
              style={{ animationDelay: "0.5s" }}
            >
              <TrendingUp className="size-4 shrink-0" strokeWidth={2.25} />
              <span className="hero-ui-title text-[12px] text-white sm:text-[13px]">
                +12h this week
              </span>
            </div>

            <div
              className="hero-float hero-float-c absolute top-[56%] left-[-2%] z-40 flex items-center gap-2 rounded-2xl border border-sky-200/40 bg-[#0284c7] px-3.5 py-2.5 text-white shadow-lg sm:left-[-6%]"
              style={{ animationDelay: "0.9s" }}
            >
              <BookOpen className="size-4 shrink-0" strokeWidth={2.25} />
              <span className="hero-ui-title text-[12px] text-white sm:text-[13px]">
                60+ courses
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f3f8fc] to-transparent"
        aria-hidden
      />
    </section>
  );
}
