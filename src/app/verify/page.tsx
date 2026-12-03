import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CpdClaimsNotice } from "@/components/marketing/certificate-claims-notice";
import { Logo } from "@/components/marketing/logo";
import { SceneCanvas } from "@/components/motion/scene-canvas";
import { VerifyForm } from "@/components/learning/verify-form";

export const metadata: Metadata = {
  title: "Certificate verification",
  description: `Verify a ${brand.name} completion certificate and training record.`,
};

export default function VerifyPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[#05080f]">
      <SceneCanvas variant="section" />
      <div className="relative border-b border-white/10 bg-[#05080f]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo light compact />
        </div>
      </div>
      <main className="relative mx-auto w-full max-w-xl flex-1 px-4 py-16">
        <p className="text-xs font-bold tracking-[0.18em] text-teal-300 uppercase">
          {brand.products.certificates}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
          Verify a certificate
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Enter a certificate ID (prefix <strong className="text-slate-200">{brand.certificatePrefix}-</strong>) to
          confirm it was issued by {brand.tradingAs}. A valid ID confirms completion of a named
          course.
        </p>
        <div className="mt-8">
          <Suspense fallback={<p className="text-sm text-slate-400">Loading the checker…</p>}>
            <VerifyForm />
          </Suspense>
        </div>
        <div className="mt-8">
          <CpdClaimsNotice compact />
        </div>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="font-bold text-amber-200 hover:underline">
            Return to {brand.name}
          </Link>
        </p>
      </main>
    </div>
  );
}
