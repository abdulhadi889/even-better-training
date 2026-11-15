import type { Metadata } from "next";

export const instant = false;
import { Suspense } from "react";
import { AuthScreen } from "@/components/auth/auth-screen";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Trainer login",
  description: "Sign in to Trainer Studio.",
};

type SearchParams = Promise<{ next?: string }>;

export default function InstructorLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <AuthScreen>
      <Suspense fallback={<p className="text-sm text-[#cbbfae]">Loading…</p>}>
        <InstructorLoginForm searchParams={searchParams} />
      </Suspense>
    </AuthScreen>
  );
}

async function InstructorLoginForm({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  return <AuthForm mode="login" portal="instructor" nextPath={params.next} />;
}
