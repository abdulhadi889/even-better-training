import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Corporate training",
  description: "Evenbetters Business — employee training, assignments, and reporting.",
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
    <>
      <section className="border-b border-slate-200 bg-[var(--eb-navy)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-wide text-teal-300 uppercase">
            Evenbetters Business
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Corporate training for UK organisations
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            Purchase training for your employees, invite your team, assign courses, and monitor
            progress from one dashboard.
          </p>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-8 bg-white text-[var(--eb-navy)] hover:bg-teal-50",
            )}
          >
            Request a business package
          </Link>
        </div>
      </section>
      <Section>
        <SectionHeading
          title="Built for company administrators"
          description="Example: a UK company purchases a 50-user package, invites employees, assigns courses, and tracks completion in one place."
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--eb-teal)]" />
              <span className="text-sm text-slate-700">{feature}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
