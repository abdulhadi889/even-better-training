"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  resetPassword,
  signIn,
  signUp,
  type AuthActionState,
} from "@/features/authentication/actions";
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
  const action =
    mode === "login" ? signIn : mode === "register" ? signUp : resetPassword;
  const [state, formAction, pending] = useActionState(action, initialState);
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
        ? "Join Positive Futures Training as a learner."
        : "Enter your email and we will send reset instructions.";

  const submit =
    mode === "login"
      ? `Sign in as ${config.label.toLowerCase()}`
      : mode === "register"
        ? "Create account"
        : "Send reset link";

  return (
    <div>
      <p className="text-xs font-bold tracking-wide text-[var(--eb-teal)] uppercase">
        {config.product}
      </p>
      <h1 className="mt-2 font-heading text-2xl font-semibold text-[var(--eb-navy)]">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-600">{description}</p>

      {state.error ? (
        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          {state.error}
        </div>
      ) : null}
      {state.success ? (
        <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-3 text-sm text-teal-900">
          {state.success}
        </div>
      ) : null}

      <form action={formAction} className="mt-6 space-y-4">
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
            "w-full justify-center border-0 bg-[var(--eb-amber)] text-lg font-bold text-white hover:bg-amber-600 disabled:opacity-60",
          )}
        >
          {pending ? "Please wait…" : submit}
        </button>
      </form>

      {mode === "login" ? (
        <form action={enterDemoAction} className="mt-3">
          <input type="hidden" name="portal" value={portal} />
          <button
            type="submit"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "w-full justify-center border-[var(--eb-navy)] text-base font-bold text-[var(--eb-navy)]",
            )}
          >
            Explore demo {config.label.toLowerCase()} portal
          </button>
        </form>
      ) : null}

      <div className="mt-6 space-y-2 text-center text-sm text-slate-600">
        {mode === "login" ? (
          <>
            {portal === "student" ? (
              <>
                <p>
                  <Link
                    href="/forgot-password"
                    className="text-[var(--eb-royal)] hover:underline"
                  >
                    Forgot password?
                  </Link>
                </p>
                <p>
                  New learner?{" "}
                  <Link
                    href="/register"
                    className="font-medium text-[var(--eb-royal)] hover:underline"
                  >
                    Create an account
                  </Link>
                </p>
              </>
            ) : (
              <p className="text-xs text-slate-500">
                Trainer and admin accounts are created by platform administrators.
              </p>
            )}
            <div className="pt-3 text-xs">
              <p className="mb-2 font-medium text-slate-500">Other portals</p>
              <div className="flex flex-wrap justify-center gap-2">
                {portal !== "student" ? (
                  <Link href="/login" className="text-[var(--eb-royal)] hover:underline">
                    Student login
                  </Link>
                ) : null}
                {portal !== "instructor" ? (
                  <Link
                    href="/instructor/login"
                    className="text-amber-700 hover:underline"
                  >
                    Trainer login
                  </Link>
                ) : null}
                {portal !== "admin" ? (
                  <Link href="/admin/login" className="text-slate-800 hover:underline">
                    Admin login
                  </Link>
                ) : null}
              </div>
            </div>
          </>
        ) : null}
        {mode === "register" ? (
          <p>
            Already registered?{" "}
            <Link href="/login" className="font-medium text-[var(--eb-royal)] hover:underline">
              Student login
            </Link>
          </p>
        ) : null}
        {mode === "forgot-password" ? (
          <p>
            Remembered your password?{" "}
            <Link href="/login" className="font-medium text-[var(--eb-royal)] hover:underline">
              Log in
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  );
}
