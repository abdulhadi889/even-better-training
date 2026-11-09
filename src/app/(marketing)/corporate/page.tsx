import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Corporate training",
  description: "Employer Portal — employee training, assignments, and reporting.",
};

const features = [
  "Company registration and organisation administrator",
  "Employee accounts and bulk invitations",
  "Team-based enrolment and assigned programmes",
  "Mandatory training deadlines",
  "Completion tracking and performance reports",
  "Downloadable training reports and corporate invoices",
];

export default function CorporatePage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="amber"
        eyebrow="Employer Portal"
        title="Corporate training for UK organisations"
        description="Purchase training for your employees, invite your team, assign courses, and monitor progress from one dashboard."
        ctas={[
          { href: "/contact", label: "Talk to sales" },
          { href: "/pricing", label: "View pricing", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <h2 className="font-heading text-3xl font-bold text-[var(--eb-navy)]">
              Built for company administrators
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Example: a UK company purchases a 50-user package, invites employees, assigns
              courses, and tracks completion in one place.
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {features.map((feature, index) => (
            <Reveal key={feature} delayMs={index * 50}>
              <div className="hover-lift flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--eb-teal)]" />
                <p className="text-base font-medium text-[var(--eb-navy)]">{feature}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
            )}
          >
            Request an employer demo
          </Link>
        </div>
      </Section>
    </div>
  );
}
