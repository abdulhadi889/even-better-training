import type { Metadata } from "next";
import Link from "next/link";
import { CertificateList } from "@/components/learning/certificate-list";
import { CpdClaimsNotice } from "@/components/marketing/certificate-claims-notice";

export const instant = false;
export const metadata: Metadata = { title: "Certificates & training records" };

export default function CertificatesPage() {
  return (
    <>
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[#d4a574] uppercase">Records</p>
      <h1 className="mt-2 font-heading text-3xl text-[#f4efe6]">Certificates</h1>
      <p className="mt-3 max-w-2xl text-base text-[#cbbfae]">
        Each certificate is issued when you complete a course. An employer can check the ID, or
        scan the code on the certificate.
      </p>
      <div className="mt-6">
        <CpdClaimsNotice compact />
      </div>
      <CertificateList />
      <p className="mt-6 text-sm text-[#cbbfae]">
        <Link href="/verify" className="font-bold text-[#e4c39a] underline">
          Verify a certificate
        </Link>
      </p>
    </>
  );
}
