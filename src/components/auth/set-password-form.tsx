"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function SetPasswordForm() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <form
      className="portal-panel mt-8 max-w-md space-y-4 p-6"
      onSubmit={async (event) => {
        event.preventDefault();
        setPending(true);
        setError(null);
        setMessage(null);
        try {
          const supabase = createClient();
          const { error: updateError } = await supabase.auth.updateUser({ password });
          if (updateError) {
            setError(updateError.message);
          } else {
            setPassword("");
            setMessage("Password updated. You can keep using this account with the new password.");
          }
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : "Unable to update the password");
        } finally {
          setPending(false);
        }
      }}
    >
      <h2 className="font-heading text-xl font-semibold">Password</h2>
      <p className="text-sm text-slate-400">
        Use this after a reset email, or to choose a new password while you are signed in.
      </p>
      {error ? <p className="text-sm text-rose-200">{error}</p> : null}
      {message ? <p className="text-sm text-teal-100">{message}</p> : null}
      <div className="space-y-2">
        <Label htmlFor="new-password">New password</Label>
        <Input
          id="new-password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={cn(buttonVariants({ size: "lg" }), "border-0 bg-[var(--eb-amber)] font-bold text-slate-950")}
      >
        {pending ? "Please wait…" : "Update password"}
      </button>
    </form>
  );
}
