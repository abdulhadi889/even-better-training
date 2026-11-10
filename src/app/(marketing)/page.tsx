import Link from "next/link";
import { brand, audienceSegments, bookingSteps } from "@/config/brand";
import { faqs, getPopularCourses, testimonials } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { SceneCanvas } from "@/components/motion/scene-canvas";
import { ContactForm } from "@/components/marketing/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
            {brand.tagline.split(". ")[0]}.
            <span className="mt-2 block text-orange-300">
              {brand.tagline.split(". ").slice(1).join(". ")}
            </span>
          </>
        }
        description={brand.heroSubheadline}
        ctas={[
          { href: "/courses", label: "Browse CPD courses" },
          { href: "/how-to-book", label: "How to book", variant: "secondary" },
          { href: "/contact", label: "Enquire now", variant: "ghost" },
        ]}
      >
        <div className="glass-panel w-full max-w-md rounded-[1.75rem] p-6 sm:p-7">
          <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">
            Built for growth
          </p>
          <ul className="mt-5 space-y-4 text-base text-slate-200">
            {[
              "CPD courses for individuals & teams",
              "Care home & organisation bulk licences",
              "Jobcentre partnership pathways",
              "Progress reporting, certificates & dashboards",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
            Who we train
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
            Training that scales from one learner to national contracts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Friendly, commercial CPD training for individuals, care homes, organisations, and
            Jobcentre partners — with the reporting larger contracts expect.
          </p>
        </div>
        <div data-animate="stagger" className="grid gap-5 sm:grid-cols-2">
          {audienceSegments.map((segment) => (
            <article key={segment.id} className="hover-lift glass-panel rounded-[1.5rem] p-6">
              <h3 className="font-heading text-xl font-bold text-white">{segment.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-400">{segment.description}</p>
              <Link
                href={segment.href}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-5 border-teal-400/30 bg-teal-500/10 font-bold text-teal-200 hover:bg-teal-500/20",
                )}
              >
                {segment.cta}
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div
          data-animate="fade-up"
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
              Course catalogue
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Eight core CPD courses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Safeguarding, compliance, care induction, EDI, and job-readiness — with bespoke
              programmes available on request.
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
                    className="rounded-full bg-orange-400/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-orange-300 uppercase ring-1 ring-orange-400/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-white transition group-hover:text-orange-200">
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
                  "mt-5 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-orange-400",
                )}
              >
                View course
              </Link>
            </article>
          ))}
        </div>
        <p data-animate="fade-up" className="mt-8 text-center text-sm text-slate-500">
          Need something specific?{" "}
          <Link href="/contact" className="font-bold text-teal-300 underline">
            Ask about bespoke training
          </Link>
          .
        </p>
      </Section>

      <section className="relative overflow-hidden border-y border-white/10 py-20">
        <SceneCanvas variant="section" className="opacity-70" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div data-animate="fade-up" className="mb-10 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
              How to book
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              From enquiry to certificate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              A clear commercial process for individuals, care homes, and organisations.
            </p>
          </div>
          <div data-animate="stagger" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bookingSteps.map((step) => (
              <div key={step.step} className="hover-lift glass-panel rounded-2xl p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-teal-600/40 font-heading text-sm font-bold text-teal-200 ring-1 ring-teal-400/40">
                  {step.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/how-to-book"
              className={cn(
                buttonVariants({ size: "lg" }),
                "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-orange-400",
              )}
            >
              Full booking guide
            </Link>
          </div>
        </div>
      </section>

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
            Progress &amp; reporting
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
            Dashboards, certificates, and audit-ready records
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Managers see enrolment, progress, and completions. Learners download CPD certificates
            with clear claims language.
          </p>
        </div>
        <div data-animate="stagger" className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Management dashboards",
              body: "Track staff progress across teams with bulk licences and assigned programmes.",
            },
            {
              title: "Completion certificates",
              body: "Named certificates with indicative CPD hours — not Ofqual qualifications.",
            },
            {
              title: "Group booking",
              body: "Quotes, invoices, and enrolment forms for care homes and larger organisations.",
            },
          ].map((item) => (
            <article key={item.title} className="hover-lift glass-panel rounded-[1.5rem] p-6">
              <h3 className="font-heading text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-400">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
            Testimonials
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
            Trusted by learners and training leads
          </h2>
        </div>
        <div data-animate="stagger" className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.name} className="hover-lift glass-panel rounded-[1.5rem] p-6">
              <p className="text-base leading-relaxed text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-5">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-xs text-slate-500">
                  {item.role} · {item.company}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-8 max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">FAQ</p>
          <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>
        <Accordion
          data-animate="fade-up"
          className="glass-panel rounded-[1.5rem] px-4 sm:px-6"
        >
          {faqs.slice(0, 6).map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-left text-white">{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-slate-400">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-6">
          <Link href="/faqs" className="text-sm font-bold text-teal-300 hover:underline">
            View all FAQs
          </Link>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div data-animate="fade-up">
            <p className="text-xs font-bold tracking-[0.2em] text-orange-300 uppercase">
              Enquire
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Ready for even better results?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Tell us about individual enrolment, care-home staff training, bulk licences, or a
              Jobcentre partnership. We&apos;ll reply with a quote.
            </p>
            <p className="mt-6 text-sm text-slate-500">
              Or email{" "}
              <a href={`mailto:${brand.contactEmail}`} className="font-bold text-teal-300">
                {brand.contactEmail}
              </a>
            </p>
          </div>
          <div data-animate="fade-up" className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </div>
  );
}
