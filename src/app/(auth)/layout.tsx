import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[var(--eb-navy)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="pft-mesh absolute inset-0 opacity-80" />
        <div className="pft-grid absolute inset-0 opacity-20" />
        <div className="pft-orb pft-orb-a" />
        <div className="pft-orb pft-orb-b" />
      </div>

      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-8 flex justify-center">
          <Logo showTagline light />
        </div>
        <div className="pft-page-enter rounded-[1.75rem] border border-white/15 bg-white/95 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-md sm:p-8">
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-white/75">
          <Link href="/" className="font-semibold text-amber-200 hover:text-amber-100 hover:underline">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
