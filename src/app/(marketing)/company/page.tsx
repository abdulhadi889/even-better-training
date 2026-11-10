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
      updated="10 November 2026"
      currentPath="/company"
      summary="UK companies must disclose certain particulars on their websites. Confirm the live Companies House details with your solicitor before treating this page as final."
    >
      <LegalH2>Trading disclosures</LegalH2>
      <p>
        Under the Companies Act 2006 and the Company, Limited Liability Partnership and Business
        (Names and Trading Disclosures) Regulations 2015, companies must state their registered
        name and certain particulars on websites.
      </p>
      <ul className="mt-4 space-y-2 rounded-2xl border border-white/15 bg-white/5 p-5 text-slate-100">
        {companyDisclosureLines().map((line) => (
          <li key={line} className="text-sm font-medium">
            {line}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-400">
        Placeholder phone on marketing materials: {brand.phone} — replace with the live number
        before launch.
      </p>

      <LegalH2>How our names relate</LegalH2>
      <p>
        <strong>{brand.legalName}</strong> is the legal entity operating this platform.{" "}
        <strong>{brand.name}</strong> is the public trading / product name at{" "}
        {brand.websiteDisplay}.
      </p>
      <p>
        Before launch, confirm the Companies House number, registered office, contracting party,
        and data-controller details so invoices and certificates match the live entity.
      </p>

      <LegalH2>Contact</LegalH2>
      <p>
        General: {brand.contactEmail}
        <br />
        Support: {brand.supportEmail}
        <br />
        Website: {brand.websiteDisplay}
        <br />
        Region: {brand.address}
      </p>
    </LegalPage>
  );
}
