import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Terms of use",
  description: `Terms and conditions for using ${brand.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated="9 November 2026"
      currentPath="/terms"
      summary={`These terms govern access to and use of ${brand.name}, operated by ${brand.legalName}. By creating an account, purchasing, or using the platform you agree to these terms.`}
    >
      <LegalH2>1. Who we are</LegalH2>
      <p>
        {brand.legalName} trading as {brand.name} (“we”, “us”). Contact: {brand.contactEmail}.
        Company particulars: see{" "}
        <a href="/company" className="font-bold text-[var(--eb-sky)] underline">
          Company information
        </a>
        .
      </p>

      <LegalH2>2. The service</LegalH2>
      <p>
        We provide online training content, progress tracking, assessments, and completion
        certificates for individuals and organisations. Features may be rolled out in phases.
        Marketing descriptions of future features are not contractual commitments until offered at
        checkout or in a signed order.
      </p>

      <LegalH2>3. Accounts and eligibility</LegalH2>
      <LegalList
        items={[
          "You must provide accurate registration details and keep login credentials confidential.",
          "You are responsible for activity under your account.",
          "Accounts are intended for adult learners and authorised employer users (typically 18+).",
          "We may suspend or close accounts that breach these terms, threaten security, or misuse content.",
          "Employer administrators must have authority to invite employees and process their learning data.",
        ]}
      />

      <LegalH2>4. Courses, CPD, and certificates</LegalH2>
      <LegalList
        items={[
          "Course pages state indicative CPD hours and points. See /cpd-certificates for full guidance.",
          "Unless expressly stated, certificates are professional completion records — not Ofqual-regulated qualifications, RQF awards, or licences to practise.",
          "“Skills for Care Aligned” describes topic alignment only; it is not Care Certificate award or Skills for Care endorsement.",
          "You must not misrepresent a completion certificate as a regulated qualification or competence to deliver regulated care without employer assessment.",
        ]}
      />

      <LegalH2>5. Fees, subscriptions, and taxes</LegalH2>
      <p>
        Prices are shown in GBP. VAT treatment will be confirmed with a UK tax professional before
        paid launch and displayed at checkout. Subscriptions renew as described at purchase until
        cancelled. See{" "}
        <a href="/refunds" className="font-bold text-[var(--eb-sky)] underline">
          Refunds & cancellations
        </a>
        .
      </p>

      <LegalH2>6. Acceptable use</LegalH2>
      <LegalList
        items={[
          "Do not share paid accounts, scrape content, reverse-engineer the platform, or upload malware.",
          "Do not upload unlawful, discriminatory, or confidential third-party personal data without a lawful basis.",
          "Do not use the platform to issue misleading training claims to employers or regulators.",
          "Respect intellectual property in course materials, branding, and SCORM packages.",
        ]}
      />

      <LegalH2>7. Intellectual property</LegalH2>
      <p>
        Platform software, branding, and original content remain owned by us or our licensors.
        Enrolment grants a limited, non-transferable licence to access purchased or assigned
        content for your own learning (or your organisation’s authorised employees) during the
        access period.
      </p>

      <LegalH2>8. Availability and changes</LegalH2>
      <p>
        We aim for reliable availability but do not guarantee uninterrupted access. We may update
        courses, features, or these terms. Continued use after notice of material term changes
        constitutes acceptance where permitted by law; for consumers, statutory rights are
        unaffected.
      </p>

      <LegalH2>9. Liability</LegalH2>
      <p>
        Nothing in these terms excludes liability for death or personal injury caused by
        negligence, fraud, or other liability that cannot be limited under English law. For
        consumer users, your statutory rights under the Consumer Rights Act 2015 remain. Subject to
        that, we are not liable for indirect or consequential loss, or for decisions made solely on
        the basis of a completion certificate without appropriate workplace assessment.
      </p>

      <LegalH2>10. Governing law</LegalH2>
      <p>
        These terms are governed by the laws of England and Wales. Courts of England and Wales
        have jurisdiction, without prejudice to mandatory consumer protections that apply if you
        live elsewhere in the UK.
      </p>

      <LegalH2>11. Contact</LegalH2>
      <p>
        Questions: {brand.contactEmail}. Support: {brand.supportEmail}.
      </p>
    </LegalPage>
  );
}
