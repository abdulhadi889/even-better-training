import Link from "next/link";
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
      <div className="hero-atmosphere pointer-events-none absolute inset-0 z-[1]" aria-hidden />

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
            <p
              data-animate="hero"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#99f6e4]/30 bg-[#0c3f3c]/55 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#ccfbf1] uppercase"
            >
              <span className="size-1.5 rounded-full bg-[#fb923c]" aria-hidden />
              CPD-approved online training
            </p>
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
                    cta.variant === "secondary" && "btn-quiet",
                    cta.variant === "ghost" &&
                      "border-0 bg-transparent text-[#fdba74] underline-offset-4 hover:text-white hover:underline",
                    (!cta.variant || cta.variant === "primary") && "btn-brand",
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
