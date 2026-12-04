"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#d4a574]/30 bg-[#141a1b] p-6 text-sm text-[#f4efe6]">
        Thanks. Your enquiry is saved and the team can read it in the admin console.
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setBusy(true);
        setError(null);
        import("@/lib/enquiries")
          .then(({ saveEnquiry }) =>
            saveEnquiry({
              kind: "contact",
              name: String(form.get("name") ?? ""),
              email: String(form.get("email") ?? ""),
              subject: String(form.get("subject") ?? ""),
              message: String(form.get("message") ?? ""),
            }),
          )
          .then(() => setSubmitted(true))
          .catch((cause: unknown) => {
            setError(cause instanceof Error ? cause.message : "The enquiry could not be sent.");
          })
          .finally(() => setBusy(false));
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-[#d7cfc3]">Full name</Label>
          <Input id="name" name="name" required className="border-white/10 bg-white/5 text-[#f4efe6]" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-[#d7cfc3]">Email</Label>
          <Input id="email" name="email" type="email" required className="border-white/10 bg-white/5 text-[#f4efe6]" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject" className="text-[#d7cfc3]">Subject</Label>
        <Input id="subject" name="subject" required className="border-white/10 bg-white/5 text-[#f4efe6]" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-[#d7cfc3]">Message</Label>
        <Textarea id="message" name="message" required rows={5} className="border-white/10 bg-white/5 text-[#f4efe6]" />
      </div>
      {error ? <p className="text-sm font-semibold text-[#fb7185]">{error}</p> : null}
      <button
        type="submit"
        disabled={busy}
        className={cn(buttonVariants({ size: "lg" }), "btn-gold rounded-full px-6 font-bold")}
      >
        {busy ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
