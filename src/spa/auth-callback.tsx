import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export function AuthCallbackPage() {
  const [search] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Completing sign-in…");

  useEffect(() => {
    let active = true;
    async function run() {
      const next = search.get("next") || "/student/dashboard";
      if (!isSupabaseConfigured()) {
        setMessage("Supabase is not configured.");
        return;
      }
      const supabase = createClient();
      const code = search.get("code");
      const tokenHash = search.get("token_hash");
      const type = search.get("type");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          if (active) setMessage(error.message);
          return;
        }
      } else if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: type as "signup" | "recovery" | "email",
        });
        if (error) {
          if (active) setMessage(error.message);
          return;
        }
      } else {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          if (active) setMessage("No session found. Try signing in again.");
          return;
        }
      }
      navigate(next, { replace: true });
    }
    void run();
    return () => {
      active = false;
    };
  }, [navigate, search]);

  return (
    <main className="flex flex-1 items-center justify-center p-8 text-slate-300">
      {message}
    </main>
  );
}
