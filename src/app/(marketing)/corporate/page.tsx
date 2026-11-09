import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";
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
        scene="hero"
        eyebrow="Employer Portal"
        title="Corporate training for UK organisations"
        description="Purchase training for your employees, invite your team, assign courses, and monitor progress from one dashboard."
        ctas={[
          { href: "/contact", label: "Talk to sales" },
          { href: "/pricing", label: "View pricing", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="fade-up" className="mb-10 max-w-2xl">
          <h2 className="font-heading text-3xl font-bold text-white">
            Built for company administrators
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Example: a UK company purchases a 50-user package, invites employees, assigns courses,
            and tracks completion in one place.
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
        <div className="mt-10">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
            )}
          >
            Request an employer demo
          </Link>
        </div>
      </Section>
    </div>
  );
}
