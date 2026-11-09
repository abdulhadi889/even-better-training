import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { ContactForm } from "@/components/marketing/contact-form";
import { Section, SectionHeading } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${brand.name} support and sales.`,
};

export default function ContactPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Contact"
        title="How can we help?"
        description={`Reach the ${brand.shortName} team for course questions, corporate packages, or platform support.`}
      />
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-[var(--eb-navy)]">Email:</span>{" "}
            {brand.contactEmail}
          </p>
          <p className="mt-3">
            <span className="font-semibold text-[var(--eb-navy)]">Support:</span>{" "}
            {brand.supportEmail}
          </p>
          <p className="mt-3">
            <span className="font-semibold text-[var(--eb-navy)]">Location:</span> {brand.address}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-slate-500">{brand.poweredBy}</p>
        </aside>
        <ContactForm />
      </div>
    </Section>
  );
}
