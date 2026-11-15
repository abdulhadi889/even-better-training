"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearDemo } from "@/features/authentication/demo-actions";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      className={className}
      disabled={busy}
      onClick={() => {
        setBusy(true);
        Promise.allSettled([clearDemo(), createClient().auth.signOut()]).finally(() => {
          router.replace("/");
          router.refresh();
        });
      }}
    >
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
