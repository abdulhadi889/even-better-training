import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { companyDisclosureLines } from "@/lib/legal/disclaimers";
import { LegalH2, LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Company information",
  description: `Legal entity and trading disclosures for ${brand.name}.`,
};

export default function CompanyPage() {
  return (
    <LegalPage
      title="Company information"
      updated="9 November 2026"
      currentPath="/company"
      summary="UK companies must disclose certain particulars on their websites. Confirm the live Companies House details with your solicitor before treating this page as final."
    >
      <LegalH2>Trading disclosures</LegalH2>
      <p>
        Under the Companies Act 2006 and the Company, Limited Liability Partnership and Business
        (Names and Trading Disclosures) Regulations 2015, companies must state their registered
        name and certain particulars on websites.
      </p>
      <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-5 text-[var(--eb-navy)] shadow-sm">
        {companyDisclosureLines().map((line) => (
          <li key={line} className="text-sm font-medium">
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-600">
        Placeholder phone on marketing materials: {brand.phone} — replace with the live number
        before launch.
      </p>

      <LegalH2>How our names relate</LegalH2>
      <p>
        <strong>{brand.name}</strong> is the public product / trading name of the learning
        platform at evenbettertraining.co.uk.
      </p>
      <p>
        <strong>{brand.legalName}</strong> is identified in product copy as the legal operator /
        parent company. <strong>{brand.cicName}</strong> appears in brand description where a
        community-interest vehicle is referenced. Before launch, confirm which entity is the
        contracting party, which is the data controller, and whether both names should appear on
        invoices and certificates.
      </p>

      <LegalH2>Contact</LegalH2>
      <p>
        General: {brand.contactEmail}
        <br />
        Support: {brand.supportEmail}
        <br />
        Region: {brand.address}
      </p>
    </LegalPage>
  );
}
