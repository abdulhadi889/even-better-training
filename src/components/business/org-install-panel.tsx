"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function OrgInstallPanel({ ready, sql }: { ready: boolean; sql: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function tryInstall() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/org/install", { method: "POST" });
      const body = (await response.json()) as { error?: string; hint?: string; ok?: boolean };
      if (!response.ok) {
        setMessage([body.error, body.hint].filter(Boolean).join(" — "));
        return;
      }
      setMessage("Organisation tables installed. Refresh the organisation portal.");
      window.location.reload();
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Install failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="portal-panel mt-6 space-y-4 p-6">
      <p className="text-sm text-[#cbbfae]">
        Status:{" "}
        <span className={ready ? "font-semibold text-teal-300" : "font-semibold text-amber-200"}>
          {ready ? "Tables are live" : "Tables not installed yet"}
        </span>
      </p>
      <button
        type="button"
        disabled={busy || ready}
        onClick={() => void tryInstall()}
        className={cn(buttonVariants(), "btn-gold rounded-full disabled:opacity-50")}
      >
        {busy ? "Installing…" : ready ? "Already installed" : "Install via service role"}
      </button>
      {message ? <p className="text-sm text-[#e4c39a]">{message}</p> : null}
      <div>
        <p className="text-sm font-semibold text-[#f4efe6]">Or run this SQL once in Supabase → SQL Editor</p>
        <textarea
          readOnly
          value={sql}
          className="mt-3 h-64 w-full rounded-xl border border-[#d4a574]/25 bg-[#0b1011] p-3 font-mono text-xs text-[#cbbfae]"
        />
      </div>
    </div>
  );
}
