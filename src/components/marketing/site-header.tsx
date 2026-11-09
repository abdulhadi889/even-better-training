"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { brand, loginPortals, navLinks } from "@/config/brand";
import { LoginMenu } from "@/components/marketing/login-menu";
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

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color-mix(in_srgb,var(--eb-navy)_92%,black)] text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo light compact className="shrink-0" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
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
                    ? "bg-[var(--eb-amber)] text-white shadow-lg shadow-amber-900/20"
                    : "text-white/85 hover:bg-white/10 hover:text-white",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <LoginMenu />
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover-lift h-10 border-0 bg-[var(--eb-amber)] px-4 font-bold text-white hover:bg-amber-600",
            )}
          >
            Learner login
          </Link>
        </div>

        <Sheet>
          <SheetTrigger
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "border-white/30 bg-transparent text-white lg:hidden",
            )}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(100%,22rem)] overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="text-left font-heading">{brand.name}</SheetTitle>
            </SheetHeader>

            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-orange-50"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-orange-50"
              >
                Learner login
              </Link>
            </nav>

            <div className="mt-6 space-y-2">
              <p className="px-1 text-xs font-bold tracking-wide text-slate-500 uppercase">
                Portals
              </p>
              {loginPortals.map((portal) => (
                <Link
                  key={portal.href}
                  href={portal.href}
                  className="hover-lift block rounded-xl border border-slate-200 px-3 py-3 hover:border-amber-200 hover:bg-orange-50"
                >
                  <span className="block text-sm font-bold text-[var(--eb-navy)]">
                    {portal.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">{portal.description}</span>
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
