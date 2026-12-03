import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { brand } from "@/config/brand";

export const instant = false;
export const metadata: Metadata = {
  title: "Organisation login",
  description: `Sign in to the ${brand.products.business} to allocate seats and training.`,
};

export default async function BusinessLoginPage({
  searchParams,
}: {
  searchParams?: Promise<{ next?: string } | URLSearchParams>;
}) {
  const raw = searchParams ? await searchParams : {};
  const next =
    raw instanceof URLSearchParams
      ? raw.get("next") || undefined
      : (raw as { next?: string }).next;

  return (
    <div className="relative min-h-svh overflow-hidden bg-[#071112] text-[#f4efe6]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-20 top-0 size-80 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 size-96 rounded-full bg-[#d4a574]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-svh w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-teal-300 uppercase">
            {brand.products.business}
          </p>
          <h1 className="mt-3 max-w-md font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Organisation login
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-[#9fc9c2]">
            Organisation access is free. Sign in to open your workspace, invite staff, assign courses,
            and track progress — no payment required.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-[#cde7e1]">
            <li>· Free seats for your organisation team</li>
            <li>· Invite staff and assign library courses</li>
            <li>· Insights from actual learner progress records</li>
          </ul>
        </div>

        <div className="rounded-[1.75rem] border border-teal-400/20 bg-[#0b1415]/90 p-6 shadow-[0_0_0_1px_rgba(45,212,191,0.05)] backdrop-blur sm:p-8">
          <AuthForm mode="login" portal="business" nextPath={next || "/business/dashboard"} />
          <p className="mt-6 border-t border-teal-400/15 pt-6 text-center text-xs text-[#7f9a94]">
            New organisation?{" "}
            <Link href="/register?next=/business/dashboard" className="text-teal-200 underline">
              Create a free account
            </Link>
            {" · "}
            Learner courses?{" "}
            <Link href="/login" className="text-teal-200 underline">
              Learner login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
