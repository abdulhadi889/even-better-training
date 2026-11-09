import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, Shield, UserRound } from "lucide-react";
import { brand, loginPortals } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Login portals",
  description: `Learner, trainer, and admin login for ${brand.name}.`,
};

const icons = {
  sky: UserRound,
  amber: GraduationCap,
  slate: Shield,
} as const;

export default function PortalsPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow="Access"
        title={`Sign in to ${brand.name}`}
        description="Pick the portal that matches your role — learner, trainer, or administrator."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-5 md:grid-cols-3">
          {loginPortals.map((portal, index) => {
            const Icon = icons[portal.accent];
            return (
              <Reveal key={portal.href} delayMs={index * 80}>
                <div
                  className={cn(
                    "hover-lift h-full rounded-[1.75rem] border p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)]",
                    portal.accent === "sky" &&
                      "border-sky-200 bg-[linear-gradient(160deg,#f0f9ff_0%,#ffffff_55%)]",
                    portal.accent === "amber" &&
                      "border-amber-200 bg-[linear-gradient(160deg,#fffbeb_0%,#ffffff_55%)]",
                    portal.accent === "slate" &&
                      "border-slate-300 bg-[linear-gradient(160deg,#f8fafc_0%,#ffffff_55%)]",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-2xl text-white shadow-lg",
                      portal.accent === "sky" && "bg-[var(--eb-sky)]",
                      portal.accent === "amber" && "bg-[var(--eb-amber)]",
                      portal.accent === "slate" && "bg-slate-800",
                    )}
                  >
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-5 text-xs font-bold tracking-[0.16em] text-slate-500 uppercase">
                    {portal.subtitle}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-[var(--eb-navy)]">
                    {portal.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {portal.description}
                  </p>
                  <Link
                    href={portal.href}
                    className={cn(
                      buttonVariants(),
                      "mt-6 border-0 font-bold text-white",
                      portal.accent === "sky" && "bg-[var(--eb-royal)] hover:bg-blue-700",
                      portal.accent === "amber" && "bg-amber-600 hover:bg-amber-500",
                      portal.accent === "slate" && "bg-slate-900 hover:bg-slate-800",
                    )}
                  >
                    Continue to {portal.title.toLowerCase()}
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
