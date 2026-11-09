"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "pft_cookie_prefs_v1";

type Prefs = {
  essential: true;
  analytics: boolean;
  decidedAt: string;
};

function readPrefs(): Prefs | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Prefs;
  } catch {
    return null;
  }
}

function writePrefs(analytics: boolean) {
  const prefs: Prefs = {
    essential: true,
    analytics,
    decidedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

/**
 * PECR-oriented banner: essential cookies only by default.
 * Non-essential (e.g. analytics) stay off until Accept.
 * No analytics scripts are loaded in this scaffold — prefs are stored for future use.
 */
export function CookieNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const existing = readPrefs();
    if (!existing) setOpen(true);
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-[60] p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 sm:flex-row sm:items-end sm:gap-6">
        <div className="flex-1">
          <p className="font-heading text-base font-bold text-[var(--eb-navy)]">Cookies</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            We use essential cookies to run secure login and remember your cookie choice. Optional
            analytics cookies stay off unless you accept them.{" "}
            <Link href="/cookies" className="font-bold text-[var(--eb-sky)] underline">
              Cookie policy
            </Link>
            {" · "}
            <Link href="/privacy" className="font-bold text-[var(--eb-sky)] underline">
              Privacy
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-slate-300 font-bold text-[var(--eb-navy)]",
            )}
            onClick={() => {
              writePrefs(false);
              setOpen(false);
            }}
          >
            Essential only
          </button>
          <button
            type="button"
            className={cn(
              buttonVariants(),
              "border-0 bg-[var(--eb-navy)] font-bold text-white hover:bg-[#234876]",
            )}
            onClick={() => {
              writePrefs(true);
              setOpen(false);
            }}
          >
            Accept optional
          </button>
        </div>
      </div>
    </div>
  );
}
