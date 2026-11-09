import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, Shield, UserRound } from "lucide-react";
import { loginPortals } from "@/config/brand";
import { Section, SectionHeading } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Login portals",
  description: "Student, trainer, and admin login for Evenbetters Academy.",
};

const icons = {
  sky: UserRound,
  amber: GraduationCap,
  slate: Shield,
} as const;

export default function PortalsPage() {
  return (
    <Section className="bg-gradient-to-b from-sky-50 via-white to-amber-50/40">
      <SectionHeading
        eyebrow="Access"
        title="Sign in to Evenbetters Academy"
        description="Pick the portal that matches your role — student, trainer, or administrator."
        align="center"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {loginPortals.map((portal) => {
          const Icon = icons[portal.accent];
          return (
            <div
              key={portal.href}
              className={cn(
                "rounded-3xl border p-6 shadow-sm",
                portal.accent === "sky" && "border-sky-200 bg-gradient-to-br from-sky-50 to-blue-100",
                portal.accent === "amber" &&
                  "border-amber-200 bg-gradient-to-br from-amber-50 to-orange-100",
                portal.accent === "slate" &&
                  "border-slate-300 bg-gradient-to-br from-slate-50 to-slate-200",
              )}
            >
              <span
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-xl text-white",
                  portal.accent === "sky" && "bg-sky-500",
                  portal.accent === "amber" && "bg-amber-500",
                  portal.accent === "slate" && "bg-slate-800",
                )}
              >
                <Icon className="size-5" />
              </span>
              <p className="mt-4 text-xs font-bold tracking-wide text-slate-500 uppercase">
                {portal.subtitle}
              </p>
              <h2 className="mt-1 font-heading text-2xl font-semibold text-[var(--eb-navy)]">
                {portal.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {portal.description}
              </p>
              <Link
                href={portal.href}
                className={cn(
                  buttonVariants(),
                  "mt-6 border-0 text-white",
                  portal.accent === "sky" && "bg-[var(--eb-royal)] hover:bg-blue-600",
                  portal.accent === "amber" && "bg-amber-600 hover:bg-amber-500",
                  portal.accent === "slate" && "bg-slate-900 hover:bg-slate-800",
                )}
              >
                Continue to {portal.title.toLowerCase()}
              </Link>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
