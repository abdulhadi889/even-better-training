import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { brand } from "@/config/brand";
import { pricingPlans } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: `${brand.name} individual enrolment, Learner Pro, and organisation bulk-licence pricing.`,
};

export default function PricingPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Price list"
        title="Even Better Training Ltd — Price List"
        description={`${brand.legalName} · CPD-approved online training · ${brand.websiteDisplay}. Individual enrolment, Learner Pro, and organisation packages with bulk licences, invoices, and dashboards.`}
        ctas={[
          { href: "/how-to-book", label: "How to book" },
          { href: "/refunds", label: "Refunds & cancellations", variant: "ghost" },
        ]}
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="stagger" className="grid gap-5 lg:grid-cols-4">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "hover-lift relative flex h-full flex-col rounded-[1.5rem] p-6",
                "glass-panel",
                plan.highlighted && "ring-2 ring-orange-400/60",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--eb-amber)] px-3 py-1 text-[11px] font-bold tracking-wide text-slate-950 uppercase">
                  Recommended
                </span>
              ) : null}
              <h2 className="font-heading text-lg font-bold text-white">{plan.name}</h2>
              <p className="mt-1 text-sm text-slate-400">{plan.description}</p>
              <p className="mt-5">
                <span className="font-heading text-3xl font-bold text-white">{plan.priceLabel}</span>
                {plan.period ? (
                  <span className="ml-1 text-sm text-slate-500">{plan.period}</span>
                ) : null}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-300" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={cn(
                  buttonVariants(),
                  "mt-6 w-full justify-center border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-orange-400",
                )}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        <p
          data-animate="fade-up"
          className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-slate-500"
        >
          Organisation and care-home packages are quoted. Subscriptions renew automatically unless
          cancelled. VAT treatment is confirmed with a UK tax professional before launch. See{" "}
          <Link href="/refunds" className="font-bold text-orange-200 underline">
            Refunds & cancellations
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
