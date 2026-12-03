import type { Metadata } from "next";
import { AuthScreen } from "@/components/auth/auth-screen";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Trainer login",
  description: "Sign in to Trainer Studio.",
};

type SearchParams = Promise<{ next?: string } | URLSearchParams>;

export default async function InstructorLoginPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const raw = searchParams ? await searchParams : {};
  const next =
    raw instanceof URLSearchParams
      ? raw.get("next") || undefined
      : (raw as { next?: string }).next;
  return (
    <AuthScreen>
      <AuthForm mode="login" portal="instructor" nextPath={next} />
    </AuthScreen>
  );
}
