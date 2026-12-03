import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "CPD courses and bespoke packages from Even Better Services Ltd, tailored to each company's requirements.",
};

export default function CoursesPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Course catalogue"
        title="CPD courses uploaded as SCORM bundles"
        description={
          <>
            The previous built-in catalogue has been cleared. New courses are added as SCORM zip
            bundles and then appear here for learners. See{" "}
            <Link href="/cpd-certificates" className="font-bold text-orange-300 underline">
              CPD &amp; certificates
            </Link>
            .
          </>
        }
        ctas={[
          { href: "/admin/scorm", label: "Upload course bundle", variant: "secondary" },
          { href: "/contact", label: "Ask about bespoke", variant: "ghost" },
        ]}
      />
      <Section tone="mist" className="pt-10 sm:pt-12">
        <CatalogueFilters />
        <p data-animate="fade-up" className="mt-10 text-center text-sm text-slate-500">
          Need a custom programme for your organisation?{" "}
          <Link href="/contact" className="font-bold text-teal-300 underline">
            Enquire about bespoke packages
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
