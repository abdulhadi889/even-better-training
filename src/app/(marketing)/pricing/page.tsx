import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { planAccents } from "@/config/colors";
import { pricingPlans } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Positive Futures subscription plans and course purchase options.",
};

export default function PricingPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow="Pricing"
        title="Simple plans for individuals and businesses"
        description="Monthly and annual options will be managed from the admin panel. Example launch prices shown below."
        ctas={[{ href: "/refunds", label: "Refunds & cancellations", variant: "ghost" }]}
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-5 lg:grid-cols-4">
          {pricingPlans.map((plan, index) => {
            const accent = planAccents[plan.id as keyof typeof planAccents] ?? planAccents.free;
            return (
              <Reveal key={plan.id} delayMs={index * 70}>
                <div
                  className={cn(
                    "hover-lift relative flex h-full flex-col rounded-[1.5rem] border bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.4)]",
                    plan.highlighted && "ring-2 ring-[var(--eb-amber)]",
                  )}
                  style={{
                    borderColor: accent.border,
                    background: `linear-gradient(180deg, ${accent.soft} 0%, white 42%)`,
                  }}
                >
                  {plan.highlighted ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--eb-amber)] px-3 py-1 text-[11px] font-bold tracking-wide text-white uppercase">
                      Recommended
                    </span>
                  ) : null}
                  <h2 className="font-heading text-lg font-bold text-[var(--eb-navy)]">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{plan.description}</p>
                  <p className="mt-5">
                    <span className="font-heading text-3xl font-bold text-[var(--eb-navy)]">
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
                    className={cn(
                      buttonVariants(),
                      "mt-6 w-full justify-center border-0 font-bold text-white",
                    )}
                    style={{ backgroundColor: accent.button }}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
          Subscriptions renew automatically unless cancelled. Clear renewal and cancellation
          details are shown at checkout. VAT treatment is configurable per product and will be
          confirmed with a UK tax professional before launch. See{" "}
          <Link href="/refunds" className="font-bold text-[var(--eb-sky)] underline">
            Refunds & cancellations
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
