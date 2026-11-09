import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${brand.name} support and sales.`,
};

export default function ContactPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="subtle"
        eyebrow="Contact"
        title="How can we help?"
        description={`Reach the ${brand.shortName} team for course questions, corporate packages, or platform support.`}
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-amber-300 uppercase">
              Direct contacts
            </p>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-bold text-white">Email</dt>
                <dd className="mt-1 text-slate-400">{brand.contactEmail}</dd>
              </div>
              <div>
                <dt className="font-bold text-white">Support</dt>
                <dd className="mt-1 text-slate-400">{brand.supportEmail}</dd>
              </div>
              <div>
                <dt className="font-bold text-white">Location</dt>
                <dd className="mt-1 text-slate-400">{brand.address}</dd>
              </div>
            </dl>
            <p className="mt-8 text-xs leading-relaxed text-slate-500">{brand.poweredBy}</p>
          </aside>
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </div>
  );
}
