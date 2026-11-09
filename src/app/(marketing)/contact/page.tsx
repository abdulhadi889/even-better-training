import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${brand.name} support and sales.`,
};

export default function ContactPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        tone="navy"
        eyebrow="Contact"
        title="How can we help?"
        description={`Reach the ${brand.shortName} team for course questions, corporate packages, or platform support.`}
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <aside className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)] sm:p-8">
              <p className="text-xs font-bold tracking-[0.18em] text-[var(--eb-amber)] uppercase">
                Direct contacts
              </p>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="font-bold text-[var(--eb-navy)]">Email</dt>
                  <dd className="mt-1 text-slate-600">{brand.contactEmail}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[var(--eb-navy)]">Support</dt>
                  <dd className="mt-1 text-slate-600">{brand.supportEmail}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[var(--eb-navy)]">Location</dt>
                  <dd className="mt-1 text-slate-600">{brand.address}</dd>
                </div>
              </dl>
              <p className="mt-8 text-xs leading-relaxed text-slate-500">{brand.poweredBy}</p>
            </aside>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)] sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}
