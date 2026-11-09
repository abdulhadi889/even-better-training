import Link from "next/link";
import { policyNav } from "@/config/brand";
import { legalReviewBanner } from "@/lib/legal/disclaimers";
import { PageHero } from "@/components/marketing/page-hero";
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
    <div className="pft-page-enter">
      <PageHero
        tone="mist"
        eyebrow="Legal & policies"
        title={title}
        description={
          <>
            <span className="block text-sm text-slate-500">Last updated: {updated}</span>
            {summary ? <span className="mt-3 block">{summary}</span> : null}
          </>
        }
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="mb-10 overflow-x-auto pb-1">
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
                      ? "bg-[var(--eb-navy)] text-white shadow-md shadow-slate-900/10"
                      : "bg-white text-[var(--eb-navy)] ring-1 ring-slate-200 hover:bg-orange-50",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <article className="pft-surface-panel max-w-3xl space-y-5 rounded-[1.75rem] border border-slate-200/80 p-6 text-[15px] leading-relaxed text-slate-700 shadow-[0_30px_80px_-48px_rgba(26,54,93,0.45)] sm:p-10">
          {children}
          <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <strong className="font-bold">Seek legal review:</strong> {legalReviewBanner}
          </p>
        </article>
      </Section>
    </div>
  );
}

export function LegalH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="!mt-10 font-heading text-xl font-bold tracking-tight text-[var(--eb-navy)] first:!mt-0">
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
