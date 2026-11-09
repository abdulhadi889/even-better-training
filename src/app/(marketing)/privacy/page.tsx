import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${brand.name} collects and uses personal data under UK GDPR.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="9 November 2026"
      currentPath="/privacy"
      summary={`This privacy notice explains how ${brand.legalName} (“we”, “us”) processes personal data when you use ${brand.name} (including evenbettertraining.co.uk and related learner portals).`}
    >
      <LegalH2>1. Who we are</LegalH2>
      <p>
        The data controller for this platform is {brand.legalName}, trading as {brand.name},
        based in {brand.region}. Contact: {brand.contactEmail}. Support: {brand.supportEmail}.
      </p>
      <p>
        Where {brand.cicName} is referenced in our branding, confirm the live controller /
        processor relationship with your solicitor before launch. Website company particulars
        are listed on our{" "}
        <a href="/company" className="font-bold text-[var(--eb-sky)] underline">
          Company information
        </a>{" "}
        page.
      </p>
      <p>
        If we appoint a Data Protection Officer or register with the ICO as a fee payer, those
        details will be added here.
        {brand.icoRegistration
          ? ` ICO registration: ${brand.icoRegistration}.`
          : " ICO registration number: to be confirmed."}
      </p>

      <LegalH2>2. Personal data we collect</LegalH2>
      <LegalList
        items={[
          "Identity and contact data — name, email address, organisation (if provided), phone (if provided).",
          "Account data — login identifiers, role (learner, trainer, admin, employer user), preferences.",
          "Learning data — enrolments, progress, quiz attempts, completion status, certificate records.",
          "Employer / corporate data — organisation name, invited employee accounts, assignment and completion reports (for Employer Portal users).",
          "Payment data — billing details and transaction references processed by Stripe (we do not store full card numbers).",
          "Support messages — emails or form submissions you send us.",
          "Technical data — IP address, device/browser type, security logs, cookie preference records, and similar diagnostics needed to run the service securely.",
        ]}
      />
      <p>
        We do not intentionally collect special category data. Course content may discuss care or
        safeguarding topics, but learners should not upload sensitive health or safeguarding case
        details into free-text fields unless we expressly request them for a defined purpose.
      </p>

      <LegalH2>3. Why we use personal data (purposes & lawful bases)</LegalH2>
      <LegalList
        items={[
          "Provide accounts, courses, progress tracking, and certificates — contract (UK GDPR Art. 6(1)(b)).",
          "Process payments and subscriptions — contract / legal obligation for tax and accounting records.",
          "Secure the platform, prevent abuse, and debug faults — legitimate interests (Art. 6(1)(f)).",
          "Respond to support requests — contract or legitimate interests.",
          "Send service messages (password resets, enrolment notices) — contract / legitimate interests.",
          "Optional marketing emails — consent (Art. 6(1)(a)); you can withdraw anytime.",
          "Analytics cookies / similar technologies (if enabled) — consent under PECR; see Cookie policy.",
          "Employer reporting for purchased corporate seats — contract with the organisation customer.",
        ]}
      />

      <LegalH2>4. Who we share data with</LegalH2>
      <p>We use carefully selected processors to operate the platform, which may include:</p>
      <LegalList
        items={[
          "Hosting and application infrastructure (for example Vercel or equivalent).",
          "Database, authentication, and file storage (Supabase / PostgreSQL).",
          "Payment processing (Stripe).",
          "Email delivery (for example Resend) for transactional messages.",
          "Video delivery (for example Mux) for enrolled learning content, when enabled.",
        ]}
      />
      <p>
        We may also share limited data with your employer organisation if you learn under a
        corporate licence, or if required by law (for example a court order). We do not sell
        personal data.
      </p>

      <LegalH2>5. International transfers</LegalH2>
      <p>
        Some providers may process data outside the UK. Where that happens we will use appropriate
        safeguards (such as the UK International Data Transfer Agreement / Addendum or adequacy
        regulations) as required by UK GDPR. Confirm live subprocessors and transfer tools before
        production launch.
      </p>

      <LegalH2>6. Retention</LegalH2>
      <LegalList
        items={[
          "Account and learning records — kept while your account is active and for a reasonable period afterwards so you (or your employer) can evidence training history, unless earlier deletion is required or agreed.",
          "Payment and invoice records — typically retained for up to 6 years for UK tax/accounting purposes.",
          "Support emails — retained as needed to resolve queries and improve service, then deleted or anonymised.",
          "Security logs — retained for a limited period for integrity and abuse prevention.",
        ]}
      />

      <LegalH2>7. Your rights</LegalH2>
      <p>Under UK GDPR you may have the right to:</p>
      <LegalList
        items={[
          "Access your personal data",
          "Rectify inaccurate data",
          "Erase data in certain circumstances",
          "Restrict or object to certain processing",
          "Data portability for data you provided to us",
          "Withdraw consent where processing is based on consent",
          "Lodge a complaint with the Information Commissioner’s Office (ICO) at ico.org.uk",
        ]}
      />
      <p>
        To exercise rights, email {brand.supportEmail}. We may need to verify your identity. We
        aim to respond within one month.
      </p>

      <LegalH2>8. Children</LegalH2>
      <p>
        The platform is aimed at adult learners and workforce training (typically 18+). We do not
        knowingly offer accounts directly to children. If you believe a child has provided
        personal data, contact {brand.supportEmail} so we can delete it.
      </p>

      <LegalH2>9. Cookies</LegalH2>
      <p>
        See our{" "}
        <a href="/cookies" className="font-bold text-[var(--eb-sky)] underline">
          Cookie policy
        </a>{" "}
        for details of essential and optional cookies and how to change preferences.
      </p>

      <LegalH2>10. Changes</LegalH2>
      <p>
        We may update this notice. Material changes will be highlighted on this page (and, where
        appropriate, notified in-product or by email). The “Last updated” date shows the latest
        revision.
      </p>
    </LegalPage>
  );
}
