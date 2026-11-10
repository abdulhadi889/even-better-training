"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  /** Skip observer and animate in immediately (for above-the-fold heroes). */
  eager?: boolean;
};

export function Reveal({ children, className, delayMs = 0, eager = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (eager) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setVisible(true);
      return;
    }

    const revealIfNeeded = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfNeeded()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(node);

    // Headless / odd viewport fallback so content never stays invisible.
    const fallback = window.setTimeout(() => setVisible(true), 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [eager]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible && !eager ? `${delayMs}ms` : undefined }}
      className={cn(
        eager ? "pft-page-enter" : "reveal-item",
        !eager && visible && "reveal-item-visible",
        className,
      )}
    >
      {children}
    </div>
  );
}
