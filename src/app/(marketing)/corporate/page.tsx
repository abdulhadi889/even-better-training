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
  "Completion certificates for training records and audits",
  "Quotes, invoices, and group booking",
  "Jobcentre partnership pathways on request",
  "Bespoke packages tailored to each company's requirements",
  "Clear certificate claims language — not Ofqual qualifications",
];

export default function CorporatePage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="hero"
        eyebrow="Organisations"
        title="Care homes, employers, and national-scale training"
        description="Free organisation portal for care homes and employers — invite staff, assign courses, track progress, and issue certificates without a team payment."
        ctas={[
          { href: "/business/login", label: "Start free organisation portal" },
          { href: "/contact", label: "Talk to us", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <h2 className="font-heading text-3xl font-bold text-white">
            Built for organisation administrators
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Sign in, open a free workspace, invite your team, assign library courses, and track
            completions from the Organisation Portal — no corporate payment step.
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
            href="/business/login"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift border-0 bg-teal-400 font-bold text-slate-950 hover:bg-teal-300",
            )}
          >
            Organisation portal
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
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "border-white/30 bg-white/5 font-bold text-white hover:bg-white/10",
            )}
          >
            Talk to sales
          </Link>
        </div>
      </Section>
    </div>
  );
}
