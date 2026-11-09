import Link from "next/link";
import { policyNav } from "@/config/brand";
import { legalReviewBanner } from "@/lib/legal/disclaimers";
import { Section } from "@/components/marketing/section";
import { cn } from "@/lib/utils";

export function LegalPage({
  title,
  updated,
  summary,
  children,
  currentPath,
}: {
  title: string;
  updated: string;
  summary?: string;
  children: React.ReactNode;
  currentPath?: string;
}) {
  return (
    <Section className="py-10 sm:py-14">
      <div className="mb-8 overflow-x-auto">
        <nav aria-label="Legal pages" className="flex min-w-max gap-2">
          {policyNav.map((item) => {
            const active = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                  active
                    ? "bg-[var(--eb-navy)] text-white"
                    : "bg-white text-[var(--eb-navy)] ring-1 ring-slate-200 hover:bg-orange-50",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="max-w-3xl">
        <p className="text-sm font-bold tracking-wide text-[var(--eb-amber)] uppercase">
          Legal & policies
        </p>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-[var(--eb-navy)]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
        {summary ? (
          <p className="mt-5 text-base leading-relaxed text-slate-600">{summary}</p>
        ) : null}
      </div>

      <div className="prose-legal mt-8 max-w-3xl space-y-5 text-[15px] leading-relaxed text-slate-700">
        {children}
        <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <strong className="font-bold">Seek legal review:</strong> {legalReviewBanner}
        </p>
      </div>
    </Section>
  );
}

export function LegalH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="!mt-10 font-heading text-xl font-bold text-[var(--eb-navy)] first:!mt-0">
      {children}
    </h2>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-[var(--eb-amber)]">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
