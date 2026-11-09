import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PortalPlaceholder({
  product,
  title,
  phase,
  description,
}: {
  product: string;
  title: string;
  phase: number;
  description: string;
}) {
  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-slate-50 px-4 py-20">
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold tracking-wide text-[var(--eb-teal)] uppercase">
          {product}
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold text-[var(--eb-navy)]">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{description}</p>
        <p className="mt-4 text-xs font-medium text-slate-500">Scheduled for Phase {phase}</p>
        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "mt-8 bg-[var(--eb-navy)] text-white hover:bg-[var(--eb-royal)]",
          )}
        >
          Back to public site
        </Link>
      </div>
    </div>
  );
}
