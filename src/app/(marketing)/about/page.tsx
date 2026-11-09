import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { Section, SectionHeading } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: `Learn about ${brand.name} and parent company ${brand.parentCompany}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-br from-slate-50 via-white to-teal-50/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-wide text-[var(--eb-teal)] uppercase">
            About us
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-[var(--eb-navy)] sm:text-5xl">
            Professional training built for the UK workforce
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            {brand.name} is a digital learning platform by {brand.parentCompany}, created to
            help individuals and organisations develop practical workplace skills through
            structured online training.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              title="Our story"
              description={`${brand.shortName} exists to make high-quality professional training accessible, measurable, and ready for modern teams.`}
            />
            <p className="text-sm leading-relaxed text-slate-600">
              From individual learners building career confidence to UK businesses managing
              employee development at scale, the platform brings courses, assessments,
              certificates, and reporting together in one place.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">
              Parent company
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {brand.parentCompany} owns and operates {brand.name}. Product areas include the
              Course Catalogue, Learner Portal, Trainer Studio, Employer Portal, Admin Console,
              and Certificates & CPD Records. See{" "}
              <Link href="/company" className="font-bold text-[var(--eb-sky)] underline">
                Company information
              </Link>{" "}
              for legal disclosures.
            </p>
            <p className="mt-4 text-sm font-medium text-[var(--eb-royal)]">{brand.poweredBy}</p>
          </div>
        </div>
        <div className="mt-10">
          <Link
            href="/contact"
            className={cn(buttonVariants(), "bg-[var(--eb-navy)] hover:bg-[var(--eb-royal)]")}
          >
            Contact the team
          </Link>
        </div>
      </Section>
    </>
  );
}
