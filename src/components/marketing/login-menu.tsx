"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Building2,
  ChevronDown,
  GraduationCap,
  Shield,
  UserRound,
} from "lucide-react";
import { loginPortals } from "@/config/brand";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const icons = {
  sky: UserRound,
  teal: Building2,
  amber: GraduationCap,
  slate: Shield,
} as const;

const accents = {
  sky: {
    chip: "bg-sky-100 text-sky-700",
    hover: "hover:bg-sky-50 hover:border-sky-200",
    icon: "bg-sky-500 text-white",
  },
  teal: {
    chip: "bg-teal-100 text-teal-800",
    hover: "hover:bg-teal-50 hover:border-teal-200",
    icon: "bg-teal-500 text-white",
  },
  amber: {
    chip: "bg-amber-100 text-amber-800",
    hover: "hover:bg-amber-50 hover:border-amber-200",
    icon: "bg-amber-500 text-white",
  },
  slate: {
    chip: "bg-slate-200 text-slate-800",
    hover: "hover:bg-slate-50 hover:border-slate-300",
    icon: "bg-slate-800 text-white",
  },
} as const;

const accentLabels = {
  sky: "User",
  teal: "Org",
  amber: "Trainer",
  slate: "Admin",
} as const;

export function LoginMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "h-10 gap-1.5 rounded-full border-[#d4a574]/40 bg-transparent px-3.5 font-bold text-[#f4efe6] shadow-none hover:border-[#d4a574] hover:bg-[#d4a574]/10",
        )}
      >
        Log in
        <ChevronDown
          className={cn("size-4 transition", open && "rotate-180")}
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute top-[calc(100%+0.6rem)] right-0 z-50 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-2xl border border-sky-100 bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.16)]"
        >
          <div className="rounded-xl bg-[linear-gradient(135deg,#eff6ff_0%,#ecfeff_50%,#fffbeb_100%)] px-3 py-2.5">
            <p className="text-xs font-bold tracking-wide text-teal-800 uppercase">
              Choose your portal
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Learner, organisation, trainer, or admin
            </p>
          </div>

          <div className="mt-2 space-y-1.5">
            {loginPortals.map((portal) => {
              const Icon = icons[portal.accent];
              const tone = accents[portal.accent];
              return (
                <Link
                  key={portal.href}
                  href={portal.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border border-transparent px-3 py-3 transition",
                    tone.hover,
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg",
                      tone.icon,
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="font-heading text-sm font-semibold text-teal-950">
                        {portal.title}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase",
                          tone.chip,
                        )}
                      >
                        {accentLabels[portal.accent]}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-slate-500">
                      {portal.subtitle}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      {portal.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
