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
        scene="section"
        eyebrow="Legal & policies"
        title={title}
        description={
          <>
            <span className="block text-sm text-slate-400">Last updated: {updated}</span>
            {summary ? <span className="mt-3 block text-slate-300">{summary}</span> : null}
          </>
        }
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="fade-up" className="mb-10 overflow-x-auto pb-1">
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
                      ? "bg-[var(--eb-amber)] text-slate-950"
                      : "bg-white/5 text-slate-200 ring-1 ring-white/15 hover:bg-white/10",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <article
          data-animate="fade-up"
          className="glass-panel max-w-3xl space-y-5 rounded-[1.75rem] p-6 text-[15px] leading-relaxed text-slate-300 sm:p-10"
        >
          {children}
          <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
            <strong className="font-bold text-amber-200">Seek legal review:</strong>{" "}
            {legalReviewBanner}
          </p>
        </article>
      </Section>
    </div>
  );
}

export function LegalH2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="!mt-10 font-heading text-xl font-bold tracking-tight text-white first:!mt-0">
      {children}
    </h2>
  );
}

export function LegalList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-amber-300">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
