import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-gradient-to-br from-slate-50 via-white to-teal-50/50">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-8 flex justify-center">
          <Logo showTagline />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="font-medium text-[var(--eb-royal)] hover:underline">
            ← Back to homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
