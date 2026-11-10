import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { ContactForm } from "@/components/marketing/contact-form";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Enquire with ${brand.legalName} — ${brand.contactEmail}`,
};

export default function ContactPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="subtle"
        eyebrow="Contact / enquire"
        title="Tell us what you need"
        description="Individual enrolment, care-home staff training, organisation bulk licences, or Jobcentre partnerships — we’ll reply with a quote."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="stagger" className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-orange-300 uppercase">
              Direct contacts
            </p>
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-bold text-white">Enquiries</dt>
                <dd className="mt-1 text-slate-400">
                  <a href={`mailto:${brand.contactEmail}`} className="text-teal-300 hover:underline">
                    {brand.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-white">Support</dt>
                <dd className="mt-1 text-slate-400">
                  <a href={`mailto:${brand.supportEmail}`} className="text-teal-300 hover:underline">
                    {brand.supportEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-white">Website</dt>
                <dd className="mt-1 text-slate-400">{brand.websiteDisplay}</dd>
              </div>
              <div>
                <dt className="font-bold text-white">Legal entity</dt>
                <dd className="mt-1 text-slate-400">{brand.legalName}</dd>
              </div>
            </dl>
            <p className="mt-8 text-sm text-slate-500">
              Prefer the booking path? See{" "}
              <Link href="/how-to-book" className="font-bold text-orange-300 underline">
                How to book
              </Link>
              .
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">{brand.poweredBy}</p>
          </aside>
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </div>
  );
}
