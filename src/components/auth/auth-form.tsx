"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import {
  resetPassword,
  signUp,
  type AuthActionState,
} from "@/features/authentication/actions";
import { createClient } from "@/lib/supabase/client";
import { enterDemoAction } from "@/features/authentication/demo-actions";
import { PORTAL_CONFIG, type Portal } from "@/lib/permissions/roles";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "register" | "forgot-password";

const initialState: AuthActionState = {};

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
  const router = useRouter();
  const pending = mode === "login" ? loginPending : actionPending;
  const config = PORTAL_CONFIG[portal];

  const title =
    mode === "login"
      ? `${config.label} login`
      : mode === "register"
        ? "Create student account"
        : "Reset your password";

  const description =
    mode === "login"
      ? `Sign in to ${config.product}.`
      : mode === "register"
        ? "Join Even Better Training as a learner."
        : "Enter your email and we will send reset instructions.";

  const submit =
    mode === "login"
      ? `Sign in as ${config.label.toLowerCase()}`
      : mode === "register"
        ? "Create account"
        : "Send reset link";

  return (
    <div>
      <p className="text-xs font-bold tracking-wide text-teal-300 uppercase">
        {config.product}
      </p>
      <h1 className="mt-2 font-heading text-2xl font-semibold text-white">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-400">{description}</p>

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
                  const { error } = await supabase.auth.signInWithPassword({
                    email: String(form.get("email") || ""),
                    password: String(form.get("password") || ""),
                  });
                  if (error) {
                    setLoginError(error.message);
                    setLoginPending(false);
                    return;
                  }
                  router.push(nextPath || config.dashboardPath);
                  router.refresh();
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
            <Input id="name" name="name" required autoComplete="name" />
          </div>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        {mode !== "forgot-password" ? (
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              minLength={8}
            />
          </div>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className={cn(
            buttonVariants({ size: "lg" }),
            "w-full justify-center border-0 bg-[var(--eb-amber)] text-lg font-bold text-slate-950 hover:bg-amber-400 disabled:opacity-60",
          )}
        >
          {pending ? "Please wait…" : submit}
        </button>
      </form>

      {mode === "login" && portal !== "business" ? (
        <form
          className="mt-3"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            try {
              await enterDemoAction(form);
            } catch {
              // redirect() assigns window.location; ignore thrown RedirectError
            }
          }}
        >
          <input type="hidden" name="portal" value={portal} />
          <button
            type="submit"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "w-full justify-center border-white/25 bg-white/5 text-base font-bold text-white",
            )}
          >
            Explore demo {config.label.toLowerCase()} portal
          </button>
        </form>
      ) : null}

      <div className="mt-6 space-y-2 text-center text-sm text-slate-400">
        {mode === "login" ? (
          <>
            {portal === "student" ? (
              <>
                <p>
                  <Link href="/forgot-password" className="text-amber-200 hover:underline">
                    Forgot password?
                  </Link>
                </p>
                <p>
                  New learner?{" "}
                  <Link href="/register" className="font-medium text-amber-200 hover:underline">
                    Create an account
                  </Link>
                </p>
              </>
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
