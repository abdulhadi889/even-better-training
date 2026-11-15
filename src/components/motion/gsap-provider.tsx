"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Short, below-the-fold motion only.
 * Content stays visible on first paint. Already-visible blocks are left alone
 * so the page does not hide, then fade back in.
 */
export function GsapProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const belowFold = (el: HTMLElement) =>
          el.getBoundingClientRect().top > window.innerHeight * 0.92;

        gsap.utils.toArray<HTMLElement>("[data-animate='fade-up']").forEach((el) => {
          if (!belowFold(el)) return;
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                once: true,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-animate='stagger']").forEach((group) => {
          if (!belowFold(group)) return;
          const kids = group.querySelectorAll<HTMLElement>(":scope > *");
          if (!kids.length) return;
          gsap.fromTo(
            kids,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.04,
              ease: "power2.out",
              immediateRender: false,
              scrollTrigger: {
                trigger: group,
                start: "top 96%",
                once: true,
              },
            },
          );
        });
      });
    };

    void start();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
