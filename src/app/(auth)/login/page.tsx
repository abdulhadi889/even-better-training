import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to Learner Portal.",
};

type SearchParams = Promise<{ next?: string } | URLSearchParams>;

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const raw = searchParams ? await searchParams : {};
  const next =
    raw instanceof URLSearchParams
      ? raw.get("next") || undefined
      : (raw as { next?: string }).next;
  return <AuthForm mode="login" nextPath={next} />;
}
