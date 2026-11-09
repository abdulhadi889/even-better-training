import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Accessibility statement",
  description: `Accessibility commitments for ${brand.name} under the Equality Act 2010.`,
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility statement"
      updated="9 November 2026"
      currentPath="/accessibility"
      summary={`${brand.name} aims to make online training usable for as many people as possible. This statement explains our intent under the Equality Act 2010 and alignment with WCAG 2.2 Level AA as a practical target.`}
    >
      <LegalH2>1. Our commitment</LegalH2>
      <p>
        We want learners, trainers, and employer administrators — including people with
        disabilities — to be able to browse courses, create accounts, complete learning, and
        download completion records. We treat accessibility as an ongoing programme, not a
        one-off badge.
      </p>

      <LegalH2>2. Standards we aim for</LegalH2>
      <LegalList
        items={[
          "Web Content Accessibility Guidelines (WCAG) 2.2 Level AA as our design and engineering target.",
          "Clear typography, sufficient colour contrast in the navy/amber brand system, and visible focus states.",
          "Semantic headings, labels on form controls, and meaningful link text.",
          "Keyboard operability for primary navigation and forms.",
          "Captions or transcripts for learning video where we control the media pipeline (Mux phase).",
        ]}
      />

      <LegalH2>3. Known limitations</LegalH2>
      <LegalList
        items={[
          "Some third-party SCORM packages uploaded by partners may not meet WCAG AA; we will prefer accessible packages and disclose known issues where practical.",
          "PDF certificates generated in later phases will need accessibility review (tagged PDF / alternative HTML record).",
          "Automated and manual audits will be scheduled before full production launch; findings will update this page.",
        ]}
      />

      <LegalH2>4. Reasonable adjustments</LegalH2>
      <p>
        If you need a reasonable adjustment to access training (for example alternative formats,
        extended time for assessments, or assistance using the portal), email{" "}
        {brand.supportEmail} with “Accessibility” in the subject line. We will discuss options in
        line with our Equality Act duties as a service provider.
      </p>

      <LegalH2>5. Feedback and complaints</LegalH2>
      <p>
        Tell us about accessibility barriers at {brand.supportEmail}. If you are not satisfied
        with our response, you may escalate through our complaints process (contact{" "}
        {brand.contactEmail}) or seek advice from the Equality Advisory and Support Service
        (equalityadvisoryservice.com).
      </p>

      <LegalH2>6. Preparation of this statement</LegalH2>
      <p>
        Prepared for {brand.legalName} trading as {brand.name}, Greater Manchester. Review this
        statement at least annually or after major interface changes.
      </p>
    </LegalPage>
  );
}
