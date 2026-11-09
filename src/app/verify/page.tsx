import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/marketing/logo";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certificate verification",
  description: "Verify an Evenbetters Certificates completion record.",
};

export default function VerifyPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo />
        </div>
      </div>
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-16">
        <p className="text-sm font-semibold tracking-wide text-[var(--eb-teal)] uppercase">
          Evenbetters Certificates
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-[var(--eb-navy)]">
          Verify a certificate
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Enter a certificate ID to confirm authenticity. Full verification against issued
          certificate records connects in Phase 6.
        </p>
        <form className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="certificateId">Certificate ID</Label>
            <Input id="certificateId" name="certificateId" placeholder="EB-XXXX-XXXX" />
          </div>
          <button
            type="button"
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full justify-center bg-[var(--eb-navy)] text-white hover:bg-[var(--eb-royal)]",
            )}
          >
            Verify certificate
          </button>
        </form>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-[var(--eb-royal)] hover:underline">
            Return to Evenbetters Academy
          </Link>
        </p>
      </main>
    </div>
  );
}
