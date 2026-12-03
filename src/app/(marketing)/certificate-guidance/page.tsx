import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CpdClaimsNotice } from "@/components/marketing/certificate-claims-notice";
import { LegalH2, LegalList, LegalPage } from "@/components/marketing/legal-page";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certificates",
  description: `How learning hours, points, and completion certificates work at ${brand.name}.`,
};

export default function CpdCertificatesPage() {
  return (
    <LegalPage
      title="Learning hours, points & certificates"
      updated="9 November 2026"
      currentPath="/certificate-guidance"
      summary="Clear claims language so learners and employers understand what an Even Better Training certificate is — and what it is not."
    >
      <CpdClaimsNotice />

      <LegalH2>How we show learning time</LegalH2>
      <LegalList
        items={[
          "Each course lists indicative learning hours based on expected active learning time (reading, video, and knowledge checks).",
          "We display learning points using a 1 hour ≈ 1 learning point convention — a common UK recording approach.",
          "Your employer, professional body, insurer, or Jobcentre adviser decides whether those hours/points count for their scheme.",
        ]}
      />

      <LegalH2>Ofqual and regulated qualifications</LegalH2>
      <p>
        Completion certificates from this platform are <strong>not</strong> Ofqual-regulated
        qualifications unless a specific course page expressly says so and names the awarding
        organisation. They do not automatically carry an RQF level and do not grant a licence to
        practise.
      </p>

      <LegalH2>Skills for Care and the Care Certificate</LegalH2>
      <p>
        Courses tagged “Skills for Care Aligned” map to common adult social care themes. That tag
        does <strong>not</strong> mean Skills for Care has endorsed this provider, that the Care
        Certificate has been awarded, or that CQC requirements are met. The Care Certificate needs
        workplace assessment and employer sign-off; e-learning alone is not enough.
      </p>

      <LegalH2>Verification</LegalH2>
      <p>
        Employers can use our certificate verification page once issued-record checks are live.
        Certificate IDs use an <strong>{brand.certificatePrefix}-</strong> prefix.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/courses"
          className={cn(
            buttonVariants({ size: "lg" }),
            "border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
          )}
        >
          Browse courses
        </Link>
        <Link
          href="/verify"
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "border-white/25 bg-white/5 font-bold text-white",
          )}
        >
          Verify a certificate
        </Link>
      </div>
    </LegalPage>
  );
}
