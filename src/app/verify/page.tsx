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
    <div className="flex min-h-full flex-1 flex-col bg-[var(--eb-surface)]">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo />
        </div>
      </div>
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16">
        <p className="text-sm font-bold tracking-wide text-[var(--eb-teal)] uppercase">
          {brand.products.certificates}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-[var(--eb-navy)]">
          Verify a certificate
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Enter a certificate ID (prefix <strong>PFT-</strong>) to confirm authenticity.
          Verification against issued records will connect when certificate issuance goes live.
          A valid ID confirms completion of a named course — not an Ofqual qualification.
        </p>
        <form className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="certificateId">Certificate ID</Label>
            <Input
              id="certificateId"
              name="certificateId"
              placeholder="PFT-XXXX-XXXX"
              autoComplete="off"
            />
          </div>
          <button
            type="button"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full justify-center border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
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
      </main>
    </div>
  );
}
