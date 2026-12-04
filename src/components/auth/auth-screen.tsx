import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export function AuthScreen({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-1 flex-col overflow-hidden bg-[#090d0e] text-[#f4efe6]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-28 left-1/2 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-[#d4a574]/16 blur-3xl" />
        <div className="absolute bottom-0 left-0 size-72 rounded-full bg-teal-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[28rem] flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-6 flex justify-center sm:mb-8">
          <Logo light />
        </div>
        <div className="rounded-[1.75rem] border border-[#d4a574]/30 bg-[#101616]/92 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-md sm:p-8">
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-[#cbbfae]">
          <Link href="/" className="font-semibold text-[#e4c39a] hover:text-[#f3e2c8] hover:underline">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
