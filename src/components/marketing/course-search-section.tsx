"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Section } from "@/components/marketing/section";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function CourseSearchSection() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <Section className="bg-gradient-to-r from-sky-100 via-cyan-50 to-amber-50 py-10 sm:py-12">
      <form
        className="anim-card mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-2xl border border-sky-200/80 bg-white/90 p-3 shadow-[0_10px_40px_rgba(14,165,233,0.15)] sm:flex-row sm:items-center"
        onSubmit={(event) => {
          event.preventDefault();
          const params = new URLSearchParams();
          if (query.trim()) params.set("q", query.trim());
          router.push(`/courses${params.toString() ? `?${params}` : ""}`);
        }}
      >
        <label htmlFor="course-search" className="sr-only">
          Find your next training course
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-sky-500" />
          <Input
            id="course-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find your next training course"
            className="h-11 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
          />
        </div>
        <button
          type="submit"
          className={cn(
            buttonVariants({ size: "lg" }),
            "anim-button h-11 border-0 bg-[var(--eb-royal)] px-6 text-white hover:bg-blue-600",
          )}
        >
          Search courses
        </button>
      </form>
    </Section>
  );
}
