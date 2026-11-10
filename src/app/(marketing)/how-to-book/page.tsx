import type { Metadata } from "next";
import Link from "next/link";
import { brand, bookingSteps } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "How to book",
  description: `How to enquire, get a quote, enrol, and access CPD training with ${brand.name}.`,
};

export default function HowToBookPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="How to book"
        title="Enquire → quote → enrol → train → certificate"
        description="A clear commercial booking path for individuals, care homes, organisations, and Jobcentre partners."
        ctas={[
          { href: "/contact", label: "Start an enquiry" },
          { href: "/pricing", label: "View pricing", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="stagger" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {bookingSteps.map((step) => (
            <article key={step.step} className="hover-lift glass-panel rounded-[1.5rem] p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-teal-600/40 font-heading text-sm font-bold text-teal-200 ring-1 ring-teal-400/40">
                {step.step}
              </span>
              <h2 className="mt-4 font-heading text-xl font-bold text-white">{step.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">{step.description}</p>
            </article>
          ))}
        </div>

        <div
          data-animate="fade-up"
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          <div className="glass-panel rounded-[1.5rem] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-white">Individuals</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Enquire for a single course or Learner Pro access. Complete the enrolment form,
              pay online (or request an invoice where offered), then start learning immediately
              once access is activated.
            </p>
          </div>
          <div className="glass-panel rounded-[1.5rem] p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-white">
              Care homes &amp; organisations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Request a group quote for bulk licences. We issue a formal quote, collect learner
              details via enrolment form, invoice your organisation, and open management
              dashboards for progress and certificates.
            </p>
          </div>
        </div>

        <div data-animate="fade-up" className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-orange-400",
            )}
          >
            Enquire now
          </Link>
          <Link
            href="/corporate"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white/30 bg-white/5 font-bold text-white hover:bg-white/10",
            )}
          >
            Organisation solutions
          </Link>
          <a
            href={`mailto:${brand.contactEmail}`}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-teal-400/30 bg-teal-500/10 font-bold text-teal-200 hover:bg-teal-500/20",
            )}
          >
            Email {brand.contactEmail}
          </a>
        </div>
      </Section>
    </div>
  );
}
