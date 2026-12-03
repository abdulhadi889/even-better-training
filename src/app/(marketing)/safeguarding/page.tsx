import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Safeguarding statement",
  description: `Safeguarding statement for ${brand.name} e-learning platform.`,
};

export default function SafeguardingPage() {
  return (
    <LegalPage
      title="Safeguarding statement"
      updated="9 November 2026"
      currentPath="/safeguarding"
      summary={`${brand.name} provides online learning about safeguarding and care practice. This statement explains our platform role — and what we are not.`}
    >
      <LegalH2>1. Our role</LegalH2>
      <p>
        We deliver e-learning modules that help learners recognise harm, raise concerns, and
        understand reporting pathways in care and community settings. Completing a module supports
        knowledge development for training records and employer induction programmes.
      </p>

      <LegalH2>2. What completion does not mean</LegalH2>
      <LegalList
        items={[
          "A completion certificate is not proof that someone is safe to work unsupervised with adults at risk or children.",
          "Online quizzes do not replace DBS checks, references, induction, supervision, or workplace assessment.",
          "We are not a local authority safeguarding board, LADO, or emergency service.",
        ]}
      />

      <LegalH2>3. If you are worried about someone</LegalH2>
      <p>
        If someone is in immediate danger, call 999. For non-emergency concerns about an adult or
        child at risk, contact your organisation’s designated safeguarding lead, local authority
        safeguarding team, or the police on 101. Do not upload identifiable safeguarding case
        details into our contact forms or learning platform unless we have a lawful, documented
        reason to receive them.
      </p>

      <LegalH2>4. Platform safety</LegalH2>
      <LegalList
        items={[
          "Accounts are intended for adult learners and authorised staff.",
          "Trainers and admins must only upload appropriate learning content.",
          "Report platform misuse or harmful content to " + brand.supportEmail + ".",
        ]}
      />

      <LegalH2>5. Review</LegalH2>
      <p>
        This statement will be reviewed with a safeguarding adviser before large-scale delivery to
        Jobcentre-referred or care-provider cohorts. Contact: {brand.contactEmail}.
      </p>
    </LegalPage>
  );
}
