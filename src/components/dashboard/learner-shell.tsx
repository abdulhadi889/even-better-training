"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HelpCircle, Menu, Moon, Minus, Plus, Sun } from "lucide-react";
import { useState } from "react";
import { brand, learnerNav } from "@/config/brand";
import { signOut } from "@/features/authentication/actions";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function LearnerShell({
  email,
  name,
  children,
}: {
  email: string;
  name: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [textScale, setTextScale] = useState(100);
  const [dark, setDark] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1" aria-label="Learner">
      {learnerNav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-lg px-3 py-2.5 text-base font-bold transition",
              active
                ? "bg-[var(--eb-amber)] text-white"
                : "text-white/90 hover:bg-white/10",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div
      className={cn("min-h-full", dark ? "bg-[#2D3748] text-white" : "bg-[var(--eb-surface)]")}
      style={{ fontSize: `${textScale}%` }}
    >
      <header className="sticky top-0 z-40 border-b border-[#234876] bg-[var(--eb-navy)] text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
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
              <SheetContent side="left" className="w-[min(100%,18rem)] bg-[var(--eb-navy)] text-white">
                <SheetHeader>
                  <SheetTitle className="text-left text-white">{brand.name}</SheetTitle>
                </SheetHeader>
                <div className="mt-6">{nav}</div>
              </SheetContent>
            </Sheet>
            <Link href="/student/dashboard" className="flex items-center gap-2">
              <Image
                src={brand.logoSrc}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full object-cover ring-2 ring-white/70"
              />
              <span className="hidden font-bold sm:block">{brand.shortName}</span>
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2" aria-label="Accessibility tools">
            <button
              type="button"
              className="rounded-md px-2 py-1.5 text-sm font-bold hover:bg-white/10"
              aria-label="Increase text size"
              onClick={() => setTextScale((v) => Math.min(130, v + 10))}
            >
              <Plus className="size-4" />
            </button>
            <button
              type="button"
              className="rounded-md px-2 py-1.5 text-sm font-bold hover:bg-white/10"
              aria-label="Decrease text size"
              onClick={() => setTextScale((v) => Math.max(90, v - 10))}
            >
              <Minus className="size-4" />
            </button>
            <button
              type="button"
              className="rounded-md px-2 py-1.5 text-sm font-bold hover:bg-white/10"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setDark((v) => !v)}
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <Link
              href="/faqs"
              className="rounded-md px-2 py-1.5 text-sm font-bold hover:bg-white/10"
              aria-label="Help"
            >
              <HelpCircle className="size-4" />
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                className="ml-1 rounded-md border border-white/30 px-3 py-1.5 text-sm font-bold hover:bg-white/10"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden rounded-2xl bg-[var(--eb-navy)] p-4 text-white lg:block">
          <p className="mb-4 text-sm text-white/70">{name}</p>
          <p className="mb-6 text-xs break-all text-white/60">{email}</p>
          {nav}
        </aside>
        <main className="min-w-0">{children}</main>
      </div>

      <footer className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-600 sm:px-6">
        © 2026 {brand.cicName} ·{" "}
        <Link href="/privacy" className="underline">
          Privacy
        </Link>{" "}
        ·{" "}
        <Link href="/privacy" className="underline">
          Safeguarding statement
        </Link>
      </footer>
    </div>
  );
}
