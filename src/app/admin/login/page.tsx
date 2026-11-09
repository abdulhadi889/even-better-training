import type { Metadata } from "next";

export const instant = false;
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Admin login",
  description: "Sign in to Evenbetters Admin.",
};

type SearchParams = Promise<{ next?: string }>;

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-gradient-to-br from-slate-100 via-white to-sky-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
          <AdminLoginForm searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function AdminLoginForm({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  return <AuthForm mode="login" portal="admin" nextPath={params.next} />;
}
