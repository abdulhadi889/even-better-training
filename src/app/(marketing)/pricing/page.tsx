import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { planAccents } from "@/config/colors";
import { pricingPlans } from "@/data/marketing";
import { Section, SectionHeading } from "@/components/marketing/section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Positive Futures subscription plans and course purchase options.",
};

export default function PricingPage() {
  return (
    <Section className="bg-gradient-to-b from-sky-50 via-white to-amber-50/40">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple plans for individuals and businesses"
        description="Monthly and annual options will be managed from the admin panel. Example launch prices shown below."
        align="center"
      />
      <div className="grid gap-5 lg:grid-cols-4">
        {pricingPlans.map((plan) => {
          const accent = planAccents[plan.id as keyof typeof planAccents] ?? planAccents.free;
          return (
            <div
              key={plan.id}
              className="relative flex h-full flex-col rounded-2xl border-2 bg-white p-6 shadow-sm"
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
              <h2 className="font-heading text-lg font-semibold text-[var(--eb-navy)]">
                {plan.name}
              </h2>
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
                className={cn(buttonVariants(), "mt-6 w-full justify-center border-0 text-white")}
                style={{ backgroundColor: accent.button }}
              >
                {plan.cta}
              </Link>
            </div>
          );
        })}
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
        Subscriptions renew automatically unless cancelled. Clear renewal and cancellation
        details are shown at checkout. VAT treatment is configurable per product and will be
        confirmed with a UK tax professional before launch.
      </p>
    </Section>
  );
}
