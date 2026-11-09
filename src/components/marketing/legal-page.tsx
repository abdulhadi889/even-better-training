import { Section } from "@/components/marketing/section";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <Section>
      <h1 className="font-heading text-4xl font-semibold tracking-tight text-[var(--eb-navy)]">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
      <div className="prose prose-slate mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-slate-700">
        {children}
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
          This draft is for platform scaffolding only. Have a UK legal professional review all
          legal and checkout copy before production launch.
        </p>
      </div>
    </Section>
  );
}
