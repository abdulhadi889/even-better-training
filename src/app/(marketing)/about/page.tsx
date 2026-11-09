import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: `Learn about ${brand.name} and parent company ${brand.parentCompany}.`,
};

export default function AboutPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow="About us"
        title="Professional training built for the UK workforce"
        description={`${brand.name} is a digital learning platform by ${brand.parentCompany}, created to help individuals and organisations develop practical workplace skills through structured online training.`}
        ctas={[
          { href: "/contact", label: "Contact the team" },
          { href: "/company", label: "Company information", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-8 shadow-[0_24px_60px_-40px_rgba(26,54,93,0.35)]">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--eb-amber)] uppercase">
                Our story
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[var(--eb-navy)]">
                Accessible, measurable training for modern teams
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                From individual learners building career confidence to UK businesses managing
                employee development at scale, the platform brings courses, assessments,
                certificates, and reporting together in one place.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-[linear-gradient(160deg,#ffffff_0%,#fff7ed_100%)] p-8 shadow-[0_24px_60px_-40px_rgba(26,54,93,0.35)]">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--eb-amber)] uppercase">
                Parent company
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-[var(--eb-navy)]">
                {brand.parentCompany}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {brand.parentCompany} owns and operates {brand.name}. Product areas include the
                Course Catalogue, Learner Portal, Trainer Studio, Employer Portal, Admin Console,
                and Certificates & CPD Records.
              </p>
              <p className="mt-5 text-sm font-semibold text-[var(--eb-royal)]">{brand.poweredBy}</p>
              <Link
                href="/company"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "mt-6 border-[var(--eb-navy)] font-bold text-[var(--eb-navy)]",
                )}
              >
                View company disclosures
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
