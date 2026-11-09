import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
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
        scene="section"
        eyebrow="About us"
        title="Professional training built for the UK workforce"
        description={`${brand.name} is a digital learning platform by ${brand.parentCompany}, created to help individuals and organisations develop practical workplace skills through structured online training.`}
        ctas={[
          { href: "/contact", label: "Contact the team" },
          { href: "/company", label: "Company information", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-[1.75rem] p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">Our story</p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-white">
              Accessible, measurable training for modern teams
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              From individual learners building career confidence to UK businesses managing
              employee development at scale, the platform brings courses, assessments,
              certificates, and reporting together in one place.
            </p>
          </div>
          <div className="glass-panel rounded-[1.75rem] p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">
              Parent company
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-white">
              {brand.parentCompany}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {brand.parentCompany} owns and operates {brand.name}. Product areas include the
              Course Catalogue, Learner Portal, Trainer Studio, Employer Portal, Admin Console,
              and Certificates & CPD Records.
            </p>
            <p className="mt-5 text-sm font-semibold text-sky-300">{brand.poweredBy}</p>
            <Link
              href="/company"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-6 border-white/25 bg-white/5 font-bold text-white",
              )}
            >
              View company disclosures
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}
