import type { Metadata } from "next";
import { InstructorApplicationForm } from "@/components/marketing/instructor-application-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Become an instructor",
  description: "Apply to teach with Trainer Studio.",
};

export default function BecomeInstructorPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow="Trainer Studio"
        title="Share your expertise with UK learners"
        description="Apply to become an instructor. Admin approval is required before courses can be published."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)] sm:p-8">
              <h2 className="font-heading text-xl font-bold text-[var(--eb-navy)]">
                What instructors can do
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
                {[
                  "Submit profile and qualifications",
                  "Create and manage assigned courses",
                  "Upload training videos and documents",
                  "Build quizzes and review submissions",
                  "Track student performance and course analytics",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--eb-amber)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)] sm:p-8">
              <InstructorApplicationForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
