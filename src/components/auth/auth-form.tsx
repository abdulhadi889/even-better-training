"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import {
  resetPassword,
  signUp,
  type AuthActionState,
} from "@/features/authentication/actions";
import { rolesForUser } from "@/lib/auth/signed-in-roles";
import { createClient } from "@/lib/supabase/client";
import { destinationForRoles, PORTAL_CONFIG, type Portal } from "@/lib/permissions/roles";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register" | "forgot-password";

const initialState: AuthActionState = {};

const fieldClass =
  "h-12 rounded-xl border-[#d4a574]/30 bg-[#0b1011] px-4 text-base text-white placeholder:text-slate-500 focus-visible:border-[#e4c39a] focus-visible:ring-[#e4c39a]/30";

export function AuthForm({
  mode,
  nextPath,
  portal = "student",
}: {
  mode: AuthMode;
  nextPath?: string;
  portal?: Portal;
}) {
  const action = mode === "register" ? signUp : resetPassword;
  const [state, formAction, actionPending] = useActionState(action, initialState);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginPending, setLoginPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const pending = mode === "login" ? loginPending : actionPending;
  const config = PORTAL_CONFIG[portal];

  const sharedLogin = mode === "login" && portal === "student";
  const title =
    mode === "login"
      ? sharedLogin
        ? "Sign in"
        : `${config.label} login`
      : mode === "register"
        ? "Create student account"
        : "Reset your password";

  const description =
    mode === "login"
      ? sharedLogin
        ? "Admin, trainer, and student accounts each open their own dashboard."
        : `Sign in to ${config.product}. You will open the dashboard for your account.`
      : mode === "register"
        ? "Join Even Better Training as a learner."
        : "Enter your email and we will send reset instructions.";

  const submit =
    mode === "login" ? (sharedLogin ? "Sign in" : `Sign in as ${config.label.toLowerCase()}`) : mode === "register" ? "Create account" : "Send reset link";

  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.18em] text-teal-300 uppercase">
        {config.product}
      </p>
      <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-400 sm:text-base">{description}</p>

      {loginError || state.error ? (
        <div className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 text-sm text-rose-200">
          {loginError || state.error}
        </div>
      ) : null}
      {state.success ? (
        <div className="mt-4 rounded-xl border border-teal-400/40 bg-teal-500/10 p-3 text-sm text-teal-100">
          {state.success}
        </div>
      ) : null}

      <form
        action={mode === "login" ? undefined : formAction}
        className="mt-6 space-y-4"
        onSubmit={
          mode === "login"
            ? async (event) => {
                event.preventDefault();
                const form = new FormData(event.currentTarget);
                setLoginPending(true);
                setLoginError(null);
                try {
                  const supabase = createClient();
                  const { data, error } = await supabase.auth.signInWithPassword({
                    email: String(form.get("email") || ""),
                    password: String(form.get("password") || ""),
                  });
                  if (error || !data.user) {
                    const message = (error?.message || "Unable to sign in").toLowerCase();
                    setLoginError(
                      message.includes("email not confirmed")
                        ? "Confirm your email first. Open the message from Even Better Training, then come back here and sign in."
                        : message.includes("invalid login credentials")
                          ? "Email or password is incorrect. Passwords are case-sensitive, so check capital letters and Caps Lock."
                          : error?.message || "Unable to sign in",
                    );
                    setLoginPending(false);
                    return;
                  }
                  const roles = await rolesForUser(supabase, data.user);
                  // No router.refresh(): in this SPA it reloads the whole site and shows a blank screen.
                  router.push(destinationForRoles(roles, nextPath));
                } catch (cause) {
                  setLoginError(cause instanceof Error ? cause.message : "Unable to sign in");
                  setLoginPending(false);
                }
              }
            : undefined
        }
      >
        <input type="hidden" name="portal" value={portal} />
        {nextPath ? <input type="hidden" name="next" value={nextPath} /> : null}
        {mode === "register" ? (
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
          </div>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={fieldClass}
          />
        </div>
        {mode !== "forgot-password" ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="password">Password</Label>
              {mode === "login" && portal === "student" ? (
                <Link href="/forgot-password" className="text-xs font-semibold text-[#e4c39a] hover:underline">
                  Forgot password?
                </Link>
              ) : null}
            </div>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={8}
                placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
                className={cn(fieldClass, "pr-16")}
              />
              <button
                type="button"
                className="absolute top-1/2 right-1 inline-flex h-10 min-w-12 -translate-y-1/2 items-center justify-center rounded-lg px-2 text-xs font-bold text-[#e4c39a] hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((open) => !open)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-2 h-12 w-full justify-center rounded-full border-0 bg-[var(--eb-amber)] text-base font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-60",
          )}
        >
          {pending ? "Please wait…" : submit}
        </button>
      </form>

      <div className="mt-6 space-y-2 text-center text-sm text-slate-400">
        {mode === "login" ? (
          <>
            {portal === "student" ? (
              <p>
                New learner?{" "}
                <Link href="/register" className="font-semibold text-amber-200 hover:underline">
                  Create an account
                </Link>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                {portal === "business"
                  ? "Organisation access is free — sign in or create an account to open your workspace."
                  : "Trainer and admin accounts are created by platform administrators."}
              </p>
            )}
          </>
        ) : null}
        {mode === "register" ? (
          <p>
            Already registered?{" "}
            <Link href="/login" className="font-medium text-amber-200 hover:underline">
              Student login
            </Link>
          </p>
        ) : null}
        {mode === "forgot-password" ? (
          <p>
            Remembered your password?{" "}
            <Link href="/login" className="font-medium text-amber-200 hover:underline">
              Log in
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
