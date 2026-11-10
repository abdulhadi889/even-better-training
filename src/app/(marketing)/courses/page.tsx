import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "Eight core CPD courses from Even Better Training Ltd — safeguarding, compliance, care induction, EDI, and job-readiness. Bespoke programmes available.",
};

export default function CoursesPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Course catalogue"
        title="Eight core CPD courses — plus bespoke on request"
        description={
          <>
            Safeguarding, health &amp; safety, GDPR, EDI, infection control, social care
            induction, and job-ready skills. Every course lists indicative CPD hours — see{" "}
            <Link href="/cpd-certificates" className="font-bold text-orange-300 underline">
              CPD &amp; certificates
            </Link>
            .
          </>
        }
        ctas={[
          { href: "/how-to-book", label: "How to book", variant: "secondary" },
          { href: "/contact", label: "Ask about bespoke", variant: "ghost" },
        ]}
      />
      <Section tone="mist" className="pt-10 sm:pt-12">
        <CatalogueFilters />
        <p data-animate="fade-up" className="mt-10 text-center text-sm text-slate-500">
          Need a custom programme for your organisation?{" "}
          <Link href="/contact" className="font-bold text-teal-300 underline">
            Enquire about bespoke training
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
