import Link from "next/link";
import Image from "next/image";
import { brand } from "@/config/brand";
import { Reveal } from "@/components/marketing/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Cta = {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "ghost";
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctas,
  tone = "navy",
  fullBleed = false,
  showBrandMark = false,
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  ctas?: Cta[];
  tone?: "navy" | "mist" | "amber";
  fullBleed?: boolean;
  showBrandMark?: boolean;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10",
        fullBleed ? "min-h-[min(92vh,52rem)]" : "min-h-[22rem]",
        tone === "navy" && "bg-[var(--eb-navy)] text-white",
        tone === "mist" && "bg-[var(--eb-surface)] text-[var(--eb-navy)]",
        tone === "amber" && "bg-[linear-gradient(135deg,#1a365d_0%,#234876_48%,#9a3412_120%)] text-white",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="pft-mesh absolute inset-0 opacity-80" />
        <div className="pft-grid absolute inset-0 opacity-[0.18]" />
        <div className="pft-orb pft-orb-a" />
        <div className="pft-orb pft-orb-b" />
      </div>

      <div
        className={cn(
          "relative mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6",
          fullBleed ? "items-end py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:py-32" : "py-16 sm:py-20",
        )}
      >
        <div className={cn(!fullBleed && "max-w-3xl")}>
          {showBrandMark ? (
            <Reveal eager>
              <div className="mb-8 flex items-center gap-4">
                <Image
                  src={brand.logoSrc}
                  alt=""
                  width={72}
                  height={72}
                  className="size-16 rounded-full object-cover ring-4 ring-white/25 sm:size-[4.5rem]"
                  priority
                />
                <div>
                  <p className="text-xs font-bold tracking-[0.22em] text-amber-300 uppercase">
                    {brand.legalName}
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {brand.name}
                  </p>
                </div>
              </div>
            </Reveal>
          ) : null}

          {eyebrow ? (
            <Reveal eager>
              <p
                className={cn(
                  "mb-4 text-xs font-bold tracking-[0.2em] uppercase",
                  tone === "mist" ? "text-[var(--eb-amber)]" : "text-amber-300",
                )}
              >
                {eyebrow}
              </p>
            </Reveal>
          ) : null}

          <Reveal eager delayMs={60}>
            <h1
              className={cn(
                "font-heading font-bold tracking-tight text-balance",
                fullBleed
                  ? "text-4xl leading-[1.08] sm:text-5xl lg:text-6xl"
                  : "text-3xl sm:text-4xl lg:text-5xl",
                tone === "mist" ? "text-[var(--eb-navy)]" : "text-white",
              )}
            >
              {title}
            </h1>
          </Reveal>

          {description ? (
            <Reveal eager delayMs={120}>
              <div
                className={cn(
                  "mt-5 max-w-xl text-base leading-relaxed sm:text-lg",
                  tone === "mist" ? "text-slate-600" : "text-white/85",
                )}
              >
                {description}
              </div>
            </Reveal>
          ) : null}

          {ctas?.length ? (
            <Reveal eager delayMs={180}>
              <div className="mt-8 flex flex-wrap gap-3">
                {ctas.map((cta) => (
                  <Link
                    key={`${cta.href}-${cta.label}`}
                    href={cta.href}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "hover-lift h-12 px-5 text-base font-bold",
                      cta.variant === "secondary" &&
                        (tone === "mist"
                          ? "border-[var(--eb-navy)] bg-transparent text-[var(--eb-navy)]"
                          : "border-white/40 bg-transparent text-white hover:bg-white/10"),
                      cta.variant === "ghost" &&
                        (tone === "mist"
                          ? "border-0 bg-transparent text-[var(--eb-sky)] underline-offset-4 hover:underline"
                          : "border-0 bg-transparent text-amber-200 underline-offset-4 hover:underline"),
                      (!cta.variant || cta.variant === "primary") &&
                        "border-0 bg-[var(--eb-amber)] text-white hover:bg-amber-600",
                    )}
                  >
                    {cta.label}
                  </Link>
                ))}
              </div>
            </Reveal>
          ) : null}
        </div>

        {children ? (
          <Reveal eager delayMs={160} className={cn(fullBleed && "lg:justify-self-end")}>
            {children}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
