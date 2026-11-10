import type { Metadata } from "next";
import { InstructorApplicationForm } from "@/components/marketing/instructor-application-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Become an instructor",
  description: "Apply to teach with Trainer Studio.",
};

export default function BecomeInstructorPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Trainer Studio"
        title="Share your expertise with UK learners"
        description="Apply to become an instructor. Admin approval is required before courses can be published."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-white">What instructors can do</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-400">
              {[
                "Submit profile and qualifications",
                "Create and manage assigned courses",
                "Upload training videos and documents",
                "Build quizzes and review submissions",
                "Track student performance and course analytics",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <InstructorApplicationForm />
          </div>
        </div>
      </Section>
    </div>
  );
}
