import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import {
  getCategoryColor,
  planAccents,
  stepColors,
  whyColors,
} from "@/config/colors";
import {
  categories,
  faqs,
  getPopularCourses,
  howItWorks,
  pricingPlans,
  testimonials,
  whyPoints,
} from "@/data/marketing";
import { CourseCard } from "@/components/courses/course-card";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { Section, SectionHeading } from "@/components/marketing/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export { CourseSearchSection } from "@/components/marketing/course-search-section";
export { HeroSection } from "@/components/marketing/hero-section";

export function CategoriesSection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Training categories"
        title="Learn by industry and skill area"
        description="Explore curated categories designed for UK professional development."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const color = getCategoryColor(category.slug);
          return (
            <Link
              key={category.slug}
              href={`/categories#${category.slug}`}
              className="anim-card block rounded-2xl border border-transparent p-5 shadow-sm"
              style={{
                background: `linear-gradient(160deg, ${color.soft} 0%, white 70%)`,
                boxShadow: `0 8px 24px ${color.ring}33`,
              }}
            >
              <span
                className="mb-3 inline-block size-2.5 rounded-full"
                style={{ backgroundColor: color.from }}
                aria-hidden
              />
              <h3 className="font-heading text-lg font-semibold" style={{ color: color.text }}>
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {category.description}
              </p>
              <p
                className="mt-4 text-xs font-bold tracking-wide uppercase"
                style={{ color: color.from }}
              >
                {category.courseCount} courses
              </p>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}

export function PopularCoursesSection() {
  const popular = getPopularCourses();
  return (
    <Section className="bg-gradient-to-b from-sky-50 via-white to-teal-50/40">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Most popular"
          title="Courses learners choose first"
          description="Start with practical programmes used by individuals and teams across the UK."
        />
        <Link
          href="/courses"
          className={cn(
            buttonVariants(),
            "anim-button shrink-0 self-start border-0 bg-[var(--eb-teal)] text-white hover:bg-teal-600",
          )}
        >
          View all courses
        </Link>
      </div>
      {popular.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-sky-200 bg-white px-6 py-12 text-center shadow-[0_8px_28px_rgba(37,99,235,0.08)]">
          <p className="font-heading text-2xl font-bold text-[var(--eb-navy)]">No courses listed yet</p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600">
            Upload new courses as SCORM zip bundles to populate this section.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </Section>
  );
}

export function WhySection() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why Even Better Training"
        title="Why choose Even Better Training?"
        description="A complete learning platform — not just a course catalogue."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {whyPoints.map((point, index) => {
          const tone = whyColors[index % whyColors.length];
          return (
            <div
              key={point.title}
              className="anim-card rounded-2xl border border-sky-100 bg-white p-6 shadow-[0_8px_28px_rgba(37,99,235,0.08)]"
            >
              <div
                className="flex size-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: tone.bg }}
              >
                <ShieldCheck className="size-6" style={{ color: tone.icon }} />
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold text-[var(--eb-navy)]">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {point.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function HowItWorksSection() {
  return (
    <Section className="bg-gradient-to-br from-amber-50 via-rose-50/60 to-sky-50">
      <SectionHeading
        eyebrow="How it works"
        title="How online learning works"
        description="Three clear steps from enrolment to certificate."
        align="center"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {howItWorks.map((item, index) => {
          const tone = stepColors[index % stepColors.length];
          return (
            <div
              key={item.step}
              className="anim-card rounded-2xl border border-white/80 p-6 text-center shadow-sm"
              style={{ backgroundColor: tone.soft }}
            >
              <div
                className="mx-auto flex size-12 items-center justify-center rounded-full font-heading text-lg font-semibold text-white"
                style={{ backgroundColor: tone.bg }}
              >
                {item.step}
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-[var(--eb-navy)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function PricingSection() {
  return (
    <Section id="plans">
      <SectionHeading
        eyebrow="Subscription plans"
        title="Plans for every stage of growth"
        description="Example launch pricing — all plans are configurable from the admin panel."
        align="center"
      />
      <div className="grid gap-5 lg:grid-cols-4">
        {pricingPlans.map((plan) => {
          const accent = planAccents[plan.id as keyof typeof planAccents] ?? planAccents.free;
          return (
            <div
              key={plan.id}
              className="anim-card relative flex h-full flex-col rounded-2xl border-2 bg-white p-6 shadow-sm"
              style={{
                borderColor: accent.border,
                background: `linear-gradient(180deg, ${accent.soft} 0%, white 45%)`,
              }}
            >
              {plan.highlighted ? (
                <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 border-0 bg-[var(--eb-teal)] text-white">
                  Recommended
                </Badge>
              ) : null}
              <h3 className="font-heading text-lg font-semibold text-[var(--eb-navy)]">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{plan.description}</p>
              <p className="mt-5">
                <span className="font-heading text-3xl font-semibold text-[var(--eb-navy)]">
                  {plan.priceLabel}
                </span>
                {plan.period ? (
                  <span className="ml-1 text-sm text-slate-500">{plan.period}</span>
                ) : null}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0"
                      style={{ color: accent.button }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={cn(buttonVariants(), "anim-button mt-6 w-full justify-center border-0 text-white")}
                style={{ backgroundColor: accent.button }}
              >
                {plan.cta}
              </Link>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function CorporateSection() {
  return (
    <Section className="overflow-hidden rounded-none bg-[linear-gradient(120deg,#1e3a8a_0%,#7c2d12_45%,#0f766e_100%)] text-white sm:mx-4 sm:rounded-3xl lg:mx-auto lg:max-w-6xl">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold tracking-wide text-amber-300 uppercase">
            Organisation Portal
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Corporate training that scales with your teams
          </h2>
          <p className="mt-4 text-base leading-relaxed text-orange-50/90">
            Invite staff, allocate seats by package, assign courses, and track completions from one
            organisation dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/business/login"
              className={cn(
                buttonVariants({ size: "lg" }),
                "border-0 bg-amber-400 text-slate-900 hover:bg-amber-300",
              )}
            >
              Open organisation portal
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/corporate"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "border-white/30 bg-white/10 text-white hover:bg-white/15",
              )}
            >
              How it works
            </Link>
          </div>
        </div>
        <div className="rounded-3xl border border-white/20 bg-white/10 p-6">
          <Building2 className="size-8 text-amber-300" />
          <ul className="mt-5 space-y-3 text-sm text-orange-50">
            {[
              "Bulk employee invitations",
              "Assigned training with deadlines",
              "Completion and performance reporting",
              "Custom packages for UK organisations",
            ].map((item) => (
              <li key={item} className="flex gap-2 rounded-lg bg-black/10 px-3 py-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function TestimonialsSection() {
  const tones = ["#e0f2fe", "#fef3c7", "#fce7f3"];
  return (
    <Section>
      <SectionHeading
        eyebrow="Testimonials"
        title="Trusted by learners and teams"
        description="Feedback from early learners and training leads."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <blockquote
            key={item.name}
            className="rounded-2xl border border-sky-100 p-6 shadow-sm"
            style={{ backgroundColor: tones[index % tones.length] }}
          >
            <p className="text-sm leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
            <footer className="mt-5">
              <p className="font-semibold text-[var(--eb-navy)]">{item.name}</p>
              <p className="text-xs text-slate-500">
                {item.role} · {item.company}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}

export function FaqSection() {
  return (
    <Section className="bg-gradient-to-b from-cyan-50 to-sky-100/60">
      <SectionHeading
        eyebrow="FAQs"
        title="Frequently asked questions"
        description="Clear answers before you enrol."
      />
      <Accordion className="rounded-2xl border border-cyan-200 bg-white px-4 shadow-[0_8px_30px_rgba(6,182,212,0.12)]">
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-[var(--eb-navy)]">{faq.question}</AccordionTrigger>
            <AccordionContent>
              <p className="text-slate-600">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-6">
        <Link href="/faqs" className="text-sm font-semibold text-[var(--eb-royal)] hover:underline">
          View all FAQs
        </Link>
      </div>
    </Section>
  );
}

export function NewsletterSection() {
  return (
    <Section>
      <div className="rounded-3xl border border-transparent bg-[linear-gradient(135deg,#2563eb_0%,#db2777_50%,#f59e0b_100%)] p-8 text-white shadow-lg sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-semibold">
            Stay ahead with training insights
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/90">
            Subscribe for new course launches, learning tips, and platform updates from
            Even Better Training.
          </p>
          <NewsletterForm />
          <p className="mt-3 text-xs text-white/80">
            Marketing messages only with your consent. You can unsubscribe at any time.
          </p>
        </div>
      </div>
    </Section>
  );
}
