"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function InstructorApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 text-sm text-teal-900">
        Thank you. Your instructor application has been recorded for review. Full submission
        storage connects in Phase 7.
      </div>
    );
  }

  return (
    <form
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" id="name" required />
        <Field label="Email" id="email" type="email" required />
      </div>
      <Field label="LinkedIn or portfolio URL" id="portfolio" />
      <div className="space-y-2">
        <Label htmlFor="expertise">Areas of expertise</Label>
        <Textarea id="expertise" name="expertise" required rows={4} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="experience">Teaching or industry experience</Label>
        <Textarea id="experience" name="experience" required rows={4} />
      </div>
      <button
        type="submit"
        className={cn(
          buttonVariants({ size: "lg" }),
          "bg-[var(--eb-navy)] text-white hover:bg-[var(--eb-royal)]",
        )}
      >
        Submit application
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  type = "text",
  required,
}: {
  label: string;
  id: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type={type} required={required} />
    </div>
  );
}
