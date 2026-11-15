import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/logos/even-better-mark.png"
      alt=""
      width={898}
      height={804}
      className={cn("object-contain", className)}
    />
  );
}

type LogoProps = {
  className?: string;
  showTagline?: boolean;
  compact?: boolean;
  light?: boolean;
};

export function Logo({ className, compact = false, light = false }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      <LogoMark className={cn("shrink-0", compact ? "size-16" : "size-20")} />
      <span className="min-w-0 text-left">
        <span
          className={cn(
            "block font-heading leading-none font-semibold tracking-tight whitespace-nowrap",
            compact ? "text-[0.95rem]" : "text-lg",
            light ? "text-[#f7f3ea]" : "text-[#1c1915]",
          )}
        >
          {brand.logoName}
        </span>
        <span className={cn("mt-1 block text-[11px] leading-none", light ? "text-[#d4a574]" : "text-[#8a5a12]")}>
          For even better experiences
        </span>
      </span>
    </Link>
  );
}
