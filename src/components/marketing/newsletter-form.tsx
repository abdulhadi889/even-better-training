"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveEnquiry } from "@/lib/enquiries";
import { cn } from "@/lib/utils";

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (done) {
    return <p className="mt-6 text-sm font-semibold text-white">You are on the list.</p>;
  }

  return (
    <form
      className="mt-6 flex flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        const email = String(new FormData(event.currentTarget).get("email") ?? "");
        setError(null);
        saveEnquiry({
          kind: "newsletter",
          name: "Newsletter",
          email,
          subject: "Newsletter",
          message: "Please add this address to course updates.",
        })
          .then(() => setDone(true))
          .catch((cause: unknown) => {
            setError(cause instanceof Error ? cause.message : "Could not save this address.");
          });
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <Input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder="you@company.co.uk"
        className="h-11 flex-1 border-0 bg-white text-slate-900"
      />
      <button
        type="submit"
        className={cn(
          buttonVariants({ size: "lg" }),
          "h-11 border-0 bg-slate-900 px-6 text-white hover:bg-slate-800",
        )}
      >
        Subscribe
      </button>
      {error ? <p className="text-sm font-semibold text-rose-200 sm:basis-full">{error}</p> : null}
    </form>
  );
}
