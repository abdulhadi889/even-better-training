import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Organisations & care homes",
  description: `Bulk licences, staff training, progress reporting, and dashboards from ${brand.name}.`,
};

const features = [
  "Bulk licences for care homes and multi-site organisations",
  "Staff enrolment forms and assigned programmes",
  "Progress reporting and management dashboards",
  "Completion certificates for CPD records and audits",
  "Quotes, invoices, and group booking",
  "Jobcentre partnership pathways on request",
  "Bespoke packages tailored to each company's requirements",
  "Clear CPD claims language — not Ofqual qualifications",
];

export default function CorporatePage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="hero"
        eyebrow="Organisations"
        title="Care homes, employers, and national-scale training"
        description="Commercial CPD training with bulk licences, invoices, progress reporting, and certificates — built for larger contracts without losing a friendly learner experience."
        ctas={[
          { href: "/contact", label: "Request a quote" },
          { href: "/how-to-book", label: "How to book", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <h2 className="font-heading text-3xl font-bold text-white">
            Built for organisation administrators
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Example: a care provider requests a 50-user package, receives a quote, returns an
            enrolment form, pays by invoice, and tracks completions from the Organisation Portal.
          </p>
        </div>
        <div data-animate="stagger" className="grid gap-4 md:grid-cols-2">
          {features.map((feature) => (
            <div key={feature} className="hover-lift glass-panel flex gap-3 rounded-2xl p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-300" />
              <p className="text-base font-medium text-slate-200">{feature}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-orange-400",
            )}
          >
            Talk to sales
          </Link>
          <Link
            href="/pricing"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white/30 bg-white/5 font-bold text-white hover:bg-white/10",
            )}
          >
            View pricing
          </Link>
        </div>
      </Section>
    </div>
  );
}
