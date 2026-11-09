import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "Employability, social care, childcare, and compliance courses with clear CPD hours from Positive Futures Training.",
};

export default function CoursesPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Course catalogue"
        title="Training that builds job-ready skills"
        description={
          <>
            Browse employability, social care, childcare, mandatory compliance, and wellbeing
            courses. Every course lists indicative CPD hours and points — see{" "}
            <Link href="/cpd-certificates" className="font-bold text-amber-300 underline">
              CPD &amp; certificates
            </Link>
            .
          </>
        }
        ctas={[
          { href: "/categories", label: "Training areas", variant: "secondary" },
          { href: "/login", label: "Learner login", variant: "ghost" },
        ]}
      />
      <Section tone="mist" className="pt-10 sm:pt-12">
        <CatalogueFilters />
      </Section>
    </div>
  );
}
