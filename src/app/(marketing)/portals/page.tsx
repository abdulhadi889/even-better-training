import type { Metadata } from "next";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Learner login",
  description: `Learner login for ${brand.name}.`,
};

export default function PortalsPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="hero"
        eyebrow="Access"
        title={`Sign in to ${brand.name}`}
        description="Sign in to your learner account for courses, progress, and certificates."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="mx-auto max-w-md">
          <div className="hover-lift glass-panel rounded-[1.75rem] p-6">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sky-400 text-slate-950 shadow-lg">
              <UserRound className="size-5" />
            </span>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-slate-500 uppercase">
              Learner Portal
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white">Learner login</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Courses, progress and CPD certificates.
            </p>
            <Link
              href="/login"
              prefetch
              className={cn(
                buttonVariants(),
                "mt-6 border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
              )}
            >
              Continue to learner login
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
