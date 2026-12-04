import Link from "next/link";
import { brand } from "@/config/brand";

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_0_0_1px_rgba(212,165,116,0.28)]",
        className,
      )}
    >
      <img
        src="/logos/even-better-mark.svg"
        alt=""
        width={120}
        height={120}
        className="size-full object-contain p-[8%]"
      />
    </span>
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
    <Link href="/" className={cx("inline-flex min-w-0 items-center", className)} aria-label={brand.name}>
      <img
        src={
          light
            ? "/logos/even-better-training-logo-on-dark.svg"
            : "/logos/even-better-training-logo.svg"
        }
        alt={brand.name}
        width={560}
        height={170}
        className={cx(
          "h-auto w-auto object-contain object-left",
          compact ? "max-h-10 max-w-[11rem] sm:max-h-11 sm:max-w-[13rem]" : "max-h-12 max-w-[14rem] sm:max-h-14 sm:max-w-[16rem]",
        )}
      />
    </Link>
  );
}
