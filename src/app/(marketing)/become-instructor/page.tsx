import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/marketing/section";
import { InstructorApplicationForm } from "@/components/marketing/instructor-application-form";

export const metadata: Metadata = {
  title: "Become an instructor",
  description: "Apply to teach with Evenbetters Instructor.",
};

export default function BecomeInstructorPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Evenbetters Instructor"
        title="Share your expertise with UK learners"
        description="Apply to become an instructor. Admin approval is required before courses can be published."
      />
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
          <h2 className="font-heading text-lg font-semibold text-[var(--eb-navy)]">
            What instructors can do
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Submit profile and qualifications</li>
            <li>Create and manage assigned courses</li>
            <li>Upload training videos and documents</li>
            <li>Build quizzes and review submissions</li>
            <li>Track student performance and course analytics</li>
          </ul>
        </div>
        <InstructorApplicationForm />
      </div>
    </Section>
  );
}
