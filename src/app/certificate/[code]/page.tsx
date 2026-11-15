import type { Metadata } from "next";
import { CertificateSheet } from "@/components/learning/certificate-sheet";

export const instant = false;
export const metadata: Metadata = { title: "Certificate" };

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <CertificateSheet code={decodeURIComponent(code)} />;
}
