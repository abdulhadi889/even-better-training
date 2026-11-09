import type { Metadata } from "next";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "Employability, social care, childcare, and compliance courses with clear CPD hours from Positive Futures Training.",
};

export default function CoursesPage() {
  return (
    <Section className="py-10 sm:py-14">
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › Course Catalogue
      </nav>
      <h1 className="font-heading text-3xl font-bold text-[var(--eb-navy)]">Course Catalogue</h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Browse employability, social care, childcare, mandatory compliance, and wellbeing
        courses for unemployed adults, care-sector workers, Jobcentre-referred learners, and
        local care-provider staff. Every course lists indicative CPD hours and points — see{" "}
        <a href="/cpd-certificates" className="font-bold text-[var(--eb-sky)] underline">
          CPD &amp; certificates
        </a>
        .
      </p>
      <div className="mt-8">
        <CatalogueFilters />
      </div>
    </Section>
  );
}
