import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
  light?: boolean;
};

export function Logo({
  className,
  showTagline = false,
  compact = false,
  light = false,
}: LogoProps) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)}>
      <Image
        src={brand.logoSrc}
        alt={`${brand.name} logo`}
        width={48}
        height={48}
        className="size-11 rounded-full object-cover shadow-sm ring-2 ring-teal-400/40 transition group-hover:ring-orange-400/70"
        priority
      />
      <span className="min-w-0">
        <span
          className={cn(
            "font-heading block text-[1.05rem] leading-tight font-bold tracking-tight sm:text-lg",
            light ? "text-white" : "text-[var(--eb-navy)]",
          )}
        >
          {compact ? brand.shortName : brand.name}
        </span>
        <span
          className={cn(
            "mt-0.5 block text-[10px] font-semibold tracking-[0.16em] uppercase",
            light ? "text-orange-200" : "text-orange-700",
          )}
        >
          Ltd
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-0.5 block text-[11px] leading-snug",
              light ? "text-white/80" : "text-slate-500",
            )}
          >
            {brand.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
