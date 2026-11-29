import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Shield, UserRound, GraduationCap } from "lucide-react";
import { brand, loginPortals } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Login portals",
  description: `Learner, organisation, trainer, and admin login for ${brand.name}.`,
};

const icons = {
  sky: UserRound,
  teal: Building2,
  amber: GraduationCap,
  slate: Shield,
} as const;

const accents: Record<string, string> = {
  sky: "bg-sky-400",
  teal: "bg-teal-400",
  amber: "bg-amber-400",
  slate: "bg-slate-300",
};

export default function PortalsPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="hero"
        eyebrow="Access"
        title={`Sign in to ${brand.name}`}
        description="Choose the portal that matches your role — learners, organisations, trainers, or platform admins."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-4 md:grid-cols-2">
          {loginPortals.map((portal) => {
            const Icon = icons[portal.accent as keyof typeof icons] ?? UserRound;
            return (
              <div key={portal.href} className="hover-lift glass-panel rounded-[1.75rem] p-6">
                <span
                  className={cn(
                    "inline-flex size-12 items-center justify-center rounded-2xl text-slate-950 shadow-lg",
                    accents[portal.accent] ?? "bg-sky-400",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <p className="mt-5 text-xs font-bold tracking-[0.16em] text-slate-500 uppercase">
                  {portal.subtitle}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-white">{portal.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{portal.description}</p>
                <Link
                  href={portal.href}
                  prefetch
                  className={cn(
                    buttonVariants(),
                    "mt-6 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
                  )}
                >
                  Continue
                </Link>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
