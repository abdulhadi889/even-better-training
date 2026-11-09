import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Evenbetters Academy privacy and data protection information.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="3 November 2026">
      <p>
        {brand.name} (“we”, “us”) is operated by {brand.parentCompany}. This notice explains how
        we collect, use, and protect personal data in line with UK GDPR principles.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">
        Information we collect
      </h2>
      <p>
        Account details, learning progress, payment records processed by Stripe, support
        messages, and limited technical logs needed to operate the platform securely.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">Your rights</h2>
      <p>
        You may request access, correction, or deletion of personal data where applicable.
        Contact {brand.supportEmail} to make a request. Cookie consent for non-essential cookies
        will be implemented before production analytics launch.
      </p>
    </LegalPage>
  );
}
