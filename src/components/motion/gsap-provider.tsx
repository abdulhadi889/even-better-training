"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Never leave marketing content stuck invisible. */
function forceVisible(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-animate]").forEach((el) => {
    el.style.opacity = "1";
    el.style.visibility = "visible";
    el.style.transform = "none";
  });
  root.querySelectorAll<HTMLElement>("[data-animate='stagger']").forEach((group) => {
    group.querySelectorAll<HTMLElement>(":scope > *").forEach((el) => {
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.transform = "none";
    });
  });
}

export function GsapProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      forceVisible();
      return;
    }

    let safetyTimer = 0;
    let cancelled = false;

    const ctx = gsap.context(() => {
      const revealFadeUp = (el: HTMLElement) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
              once: true,
            },
            onComplete: () => {
              el.style.opacity = "1";
              el.style.visibility = "visible";
            },
          },
        );
      };

      gsap.utils.toArray<HTMLElement>("[data-animate='fade-up']").forEach(revealFadeUp);

      gsap.utils.toArray<HTMLElement>("[data-animate='fade-in']").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0 },
          {
            autoAlpha: 1,
            duration: 0.75,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
            onComplete: () => {
              el.style.opacity = "1";
              el.style.visibility = "visible";
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='stagger']").forEach((group) => {
        const kids = group.querySelectorAll<HTMLElement>(":scope > *");
        if (!kids.length) return;
        gsap.fromTo(
          kids,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: group,
              start: "top 92%",
              once: true,
            },
            onComplete: () => {
              kids.forEach((el) => {
                el.style.opacity = "1";
                el.style.visibility = "visible";
              });
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-animate='hero']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16, autoAlpha: 0.6 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: Number(el.dataset.delay || 0),
            ease: "power3.out",
            clearProps: "transform",
            onComplete: () => {
              el.style.opacity = "1";
              el.style.visibility = "visible";
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax || -12),
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    // Client islands / streaming can mount after the first scan — refresh + re-scan.
    const refresh = () => {
      if (cancelled) return;
      ScrollTrigger.refresh();
    };

    requestAnimationFrame(() => {
      refresh();
      requestAnimationFrame(refresh);
    });

    safetyTimer = window.setTimeout(() => {
      if (!cancelled) forceVisible();
    }, 900);

    const onPageShow = () => forceVisible();
    window.addEventListener("pageshow", onPageShow);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener("pageshow", onPageShow);
      ctx.revert();
      forceVisible();
    };
  }, [pathname]);

  return <>{children}</>;
}
