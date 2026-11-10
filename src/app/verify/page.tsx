import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CpdClaimsNotice } from "@/components/marketing/cpd-claims-notice";
import { Logo } from "@/components/marketing/logo";
import { SceneCanvas } from "@/components/motion/scene-canvas";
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
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[#05080f]">
      <SceneCanvas variant="section" />
      <div className="relative border-b border-white/10 bg-[#05080f]/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-4">
          <Logo light compact />
        </div>
      </div>
      <main className="relative mx-auto w-full max-w-xl flex-1 px-4 py-16">
        <div className="pft-page-enter">
          <p
            data-animate="hero"
            className="text-xs font-bold tracking-[0.18em] text-teal-300 uppercase"
          >
            {brand.products.certificates}
          </p>
          <h1
            data-animate="hero"
            data-delay="0.08"
            className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl"
          >
            Verify a certificate
          </h1>
          <p
            data-animate="hero"
            data-delay="0.14"
            className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            Enter a certificate ID (prefix <strong className="text-slate-200">{brand.certificatePrefix}-</strong>) to
            confirm authenticity. A valid ID confirms completion of a named course — not an Ofqual
            qualification.
          </p>
          <form
            data-animate="hero"
            data-delay="0.2"
            className="glass-panel mt-8 space-y-4 rounded-[1.75rem] p-6 sm:p-8"
          >
            <div className="space-y-2">
              <Label htmlFor="certificateId" className="text-slate-200">
                Certificate ID
              </Label>
              <Input
                id="certificateId"
                name="certificateId"
                placeholder={`${brand.certificatePrefix}-XXXX-XXXX`}
                autoComplete="off"
                className="h-12 border-white/15 bg-white/5 text-white placeholder:text-slate-500"
              />
            </div>
            <button
              type="button"
              className={cn(
                buttonVariants({ size: "lg" }),
                "hover-lift w-full justify-center border-0 bg-[var(--eb-amber)] font-bold text-slate-950 hover:bg-amber-400",
              )}
            >
              Verify certificate
            </button>
          </form>
          <div data-animate="fade-up" className="mt-8">
            <CpdClaimsNotice compact />
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/" className="font-bold text-amber-200 hover:underline">
              Return to {brand.name}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
