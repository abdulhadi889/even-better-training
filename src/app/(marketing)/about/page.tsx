import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: `About ${brand.legalName} — ${brand.tagline}`,
};

export default function AboutPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="About us"
        title="Even better training for larger contracts and national potential"
        description={`${brand.legalName} delivers CPD-approved online training with a sleeker commercial identity — friendly for learners, robust enough for care homes, organisations, and Jobcentre partnerships.`}
        ctas={[
          { href: "/contact", label: "Enquire now" },
          { href: "/company", label: "Company information", variant: "secondary" },
        ]}
      />

      <Section tone="mist">
        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-2">
          <div className="glass-panel rounded-[1.75rem] p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">
              Our approach
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-white">
              Growth-oriented CPD with clear commercial process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              From individual enrolment to bulk licences and partnership pathways, we combine
              practical e-learning with progress reporting, certificates, and management
              dashboards. Tagline: {brand.tagline}
            </p>
          </div>
          <div className="glass-panel rounded-[1.75rem] p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">
              Legal entity
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-white">{brand.tradingAs}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              {brand.footerTradingNote} The platform is at {brand.websiteDisplay}. Product areas
              include the Course Catalogue, Learner Portal, Organisation Portal, Trainer Studio,
              Admin Console, and Certificates &amp; CPD Records.
            </p>
            <p className="mt-5 text-sm font-semibold text-teal-300">{brand.poweredBy}</p>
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
