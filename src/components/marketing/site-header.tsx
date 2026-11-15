"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { brand, navLinks } from "@/config/brand";
import { Logo } from "@/components/marketing/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d4a574]/30 bg-[#0b1011]/92 text-[#f4efe6] backdrop-blur-md">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#d4a574]"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex min-h-[4.75rem] w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Logo light compact className="min-w-0 shrink" />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-semibold transition",
                  active
                    ? "bg-[#d4a574]/15 text-[#f3e2c8]"
                    : "text-[#e7e1d6] hover:text-[#f3e2c8]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <Link
            href="/login"
            prefetch
            className={cn(
              buttonVariants({ size: "lg" }),
              "btn-gold hover-lift h-10 rounded-full px-4 font-bold",
            )}
          >
            Learner login
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "border-[#d4a574]/40 bg-transparent text-[#f4efe6] hover:bg-white/5 xl:hidden",
            )}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[min(100%,22rem)] overflow-y-auto border-[#d4a574]/25 bg-[#0b1011] text-[#f4efe6]"
          >
            <SheetHeader>
              <SheetTitle className="text-left font-heading text-base leading-snug text-[#f4efe6]">
                {brand.tradingAs}
              </SheetTitle>
            </SheetHeader>

            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#e7e1d6] hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                prefetch
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#d4a574] hover:bg-white/5"
              >
                Learner login
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
