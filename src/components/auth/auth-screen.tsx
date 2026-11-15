import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export function AuthScreen({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-1 flex-col overflow-hidden bg-[#090d0e] text-[#f4efe6]">
      <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-8 flex justify-center">
          <Logo showTagline light />
        </div>
        <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">{children}</div>
        <p className="mt-6 text-center text-sm text-[#cbbfae]">
          <Link href="/" className="font-semibold text-[#e4c39a] hover:text-[#f3e2c8] hover:underline">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
