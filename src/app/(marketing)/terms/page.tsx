import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Terms & conditions",
  description: "Terms and conditions for using Evenbetters Academy.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & conditions" updated="3 November 2026">
      <p>
        By creating an account or purchasing from {brand.name}, you agree to these terms and any
        course-specific terms shown at checkout.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">
        Platform services
      </h2>
      <p>
        We provide online training content, assessments, and completion certificates. Unless
        expressly stated, certificates are not regulated qualifications and should not be
        represented as Ofqual-accredited awards.
      </p>
      <h2 className="font-heading text-xl font-semibold text-[var(--eb-navy)]">Accounts</h2>
      <p>
        You are responsible for keeping login credentials secure and for activity under your
        account. We may suspend accounts that breach these terms or compromise platform security.
      </p>
    </LegalPage>
  );
}
