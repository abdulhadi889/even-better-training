import type { Metadata } from "next";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "CPD-accredited employability, social care, childcare, and compliance courses from Positive Futures Training.",
};

export default function CoursesPage() {
  return (
    <Section className="py-10 sm:py-14">
      <nav className="mb-4 text-sm text-slate-500" aria-label="Breadcrumb">
        Home › Course Catalogue
      </nav>
      <h1 className="font-heading text-3xl text-[var(--eb-navy)]">Course Catalogue</h1>
      <p className="mt-3 max-w-3xl text-base text-slate-600">
        Browse CPD-accredited and Skills for Care aligned training for unemployed adults,
        care-sector workers, Jobcentre-referred learners, and local care-provider staff.
      </p>
      <div className="mt-8">
        <CatalogueFilters />
      </div>
    </Section>
  );
}
