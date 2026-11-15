"use client";

import { cn } from "@/lib/utils";

type SceneVariant = "hero" | "section" | "subtle";

/** Painted CSS backdrop. WebGL is intentionally not loaded so pages paint immediately. */
export function SceneCanvas({
  className,
}: {
  variant?: SceneVariant;
  className?: string;
}) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="scene-fallback absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#041416]/10 via-transparent to-[#041416]/80" />
    </div>
  );
}
