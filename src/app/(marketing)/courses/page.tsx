import type { Metadata } from "next";
import Link from "next/link";
import { CatalogueFilters } from "@/components/courses/catalogue-filters";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Course catalogue",
  description:
    "Training courses and bespoke packages from Even Better Services Ltd, tailored to each company's requirements.",
};

export default function CoursesPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Course catalogue"
        title="Choose a course and start learning"
        description={
          <>
            Christmas Special Offer: £10, now £5 (50% off). Sign in to open a course. See{" "}
            <Link href="/certificate-guidance" className="font-bold text-orange-300 underline">
              Certificates
            </Link>
            .
          </>
        }
        ctas={[
          { href: "#course-list", label: "View courses", variant: "secondary" },
          { href: "/login", label: "Learner login", variant: "ghost" },
        ]}
      />
      <Section id="course-list" tone="mist" className="pt-10 sm:pt-12">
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
