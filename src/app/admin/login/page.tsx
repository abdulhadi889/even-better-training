import type { Metadata } from "next";

export const instant = false;
import { Suspense } from "react";
import { AuthScreen } from "@/components/auth/auth-screen";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Admin login",
  description: "Sign in to Admin Console.",
};

type SearchParams = Promise<{ next?: string }>;

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <AuthScreen>
      <Suspense fallback={<p className="text-sm text-[#cbbfae]">Loading…</p>}>
        <AdminLoginForm searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}

async function AdminLoginForm({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  return <AuthForm mode="login" portal="admin" nextPath={params.next} />;
}
