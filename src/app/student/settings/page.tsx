import type { Metadata } from "next";

export const instant = false;
import { redirect } from "next/navigation";
import { SetPasswordForm } from "@/components/auth/set-password-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Account settings" };

export default async function StudentSettingsPage() {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/student/settings");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-heading text-3xl font-semibold text-[var(--eb-navy)]">
        Account settings
      </h1>
      <p className="mt-3 text-sm text-slate-600">Signed in as {user.email}.</p>
      <SetPasswordForm />
    </div>
  );
}
