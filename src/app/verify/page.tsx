import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CpdClaimsNotice } from "@/components/marketing/cpd-claims-notice";
import { Logo } from "@/components/marketing/logo";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certificate verification",
  description: `Verify a ${brand.name} completion certificate and CPD record.`,
};

export default function VerifyPage() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[var(--eb-surface)]">
      <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden>
        <div className="pft-mesh absolute inset-0" />
      </div>
      <div className="relative border-b border-slate-200/80 bg-[var(--eb-navy)]">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo light compact />
        </div>
      </div>
      <main className="relative mx-auto w-full max-w-xl flex-1 px-4 py-16">
        <div className="pft-page-enter">
          <p className="text-xs font-bold tracking-[0.18em] text-[var(--eb-teal)] uppercase">
            {brand.products.certificates}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-[var(--eb-navy)] sm:text-4xl">
            Verify a certificate
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Enter a certificate ID (prefix <strong>PFT-</strong>) to confirm authenticity.
            Verification against issued records will connect when certificate issuance goes live.
            A valid ID confirms completion of a named course — not an Ofqual qualification.
          </p>
          <form className="mt-8 space-y-4 rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_30px_80px_-48px_rgba(26,54,93,0.4)] sm:p-8">
            <div className="space-y-2">
              <Label htmlFor="certificateId">Certificate ID</Label>
              <Input
                id="certificateId"
                name="certificateId"
                placeholder="PFT-XXXX-XXXX"
                autoComplete="off"
                className="h-12"
              />
            </div>
            <button
              type="button"
              className={cn(
                buttonVariants({ size: "lg" }),
                "hover-lift w-full justify-center border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
              )}
            >
              Verify certificate
            </button>
          </form>
          <div className="mt-8">
            <CpdClaimsNotice compact />
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/" className="font-bold text-[var(--eb-sky)] hover:underline">
              Return to {brand.name}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
