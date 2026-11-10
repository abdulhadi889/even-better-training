import Link from "next/link";
import Image from "next/image";
import { brand } from "@/config/brand";
import { SceneCanvas } from "@/components/motion/scene-canvas";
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
  fullBleed = false,
  showBrandMark = false,
  scene = "hero",
  children,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  ctas?: Cta[];
  fullBleed?: boolean;
  showBrandMark?: boolean;
  scene?: "hero" | "section" | "subtle";
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10 text-white",
        fullBleed ? "min-h-[min(94vh,56rem)]" : "min-h-[24rem]",
        className,
      )}
    >
      <SceneCanvas variant={scene} className="z-0" />

      <div
        className={cn(
          "relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6",
          fullBleed
            ? "items-center py-24 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:py-32"
            : "py-16 sm:py-20",
        )}
      >
        <div className={cn(!fullBleed && "max-w-3xl")}>
          {showBrandMark ? (
            <div data-animate="hero" data-delay="0" className="mb-8 flex items-center gap-4">
              <Image
                src={brand.logoSrc}
                alt=""
                width={72}
                height={72}
                className="size-16 rounded-full object-cover ring-2 ring-orange-400/50 sm:size-[4.5rem]"
                priority
              />
              <div>
                <p className="text-xs font-bold tracking-[0.22em] text-orange-300 uppercase">
                  {brand.legalName}
                </p>
                <p className="mt-1 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {brand.name}
                </p>
              </div>
            </div>
          ) : null}

          {eyebrow ? (
            <p
              data-animate="hero"
              data-delay="0.05"
              className="mb-4 text-xs font-bold tracking-[0.22em] text-amber-300 uppercase"
            >
              {eyebrow}
            </p>
          ) : null}

          <h1
            data-animate="hero"
            data-delay="0.1"
            className={cn(
              "font-heading font-bold tracking-tight text-balance text-white",
              fullBleed
                ? "text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
                : "text-3xl sm:text-4xl lg:text-5xl",
            )}
          >
            {title}
          </h1>

          {description ? (
            <div
              data-animate="hero"
              data-delay="0.18"
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {description}
            </div>
          ) : null}

          {ctas?.length ? (
            <div data-animate="hero" data-delay="0.28" className="mt-8 flex flex-wrap gap-3">
              {ctas.map((cta) => (
                <Link
                  key={`${cta.href}-${cta.label}`}
                  href={cta.href}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "hover-lift h-12 px-5 text-base font-bold",
                    cta.variant === "secondary" &&
                      "border-white/35 bg-white/5 text-white hover:bg-white/10",
                    cta.variant === "ghost" &&
                      "border-0 bg-transparent text-amber-200 underline-offset-4 hover:underline",
                    (!cta.variant || cta.variant === "primary") &&
                      "border-0 bg-[var(--eb-amber)] text-slate-950 hover:bg-amber-400",
                  )}
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        {children ? (
          <div data-animate="hero" data-delay="0.22" className={cn(fullBleed && "lg:justify-self-end")}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
