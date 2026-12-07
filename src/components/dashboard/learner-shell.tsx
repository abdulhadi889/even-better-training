"use client";

import Link from "next/link";
import { HelpCircle, Menu, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { brand, learnerNav } from "@/config/brand";
import { LogoMark } from "@/components/marketing/logo";
import { PortalNav } from "@/components/dashboard/portal-nav";
import { SignOutButton } from "@/components/dashboard/sign-out-button";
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
  const [textScale, setTextScale] = useState(100);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portal-app min-h-svh lg:grid lg:grid-cols-[272px_minmax(0,1fr)]" style={{ fontSize: `${textScale}%` }}>
      <aside className="hidden border-r border-[#d4a574]/20 bg-[#0b1011] lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:px-5 lg:py-6">
        <BrandLockup href="/student/dashboard" />
        <p className="mt-8 text-[11px] font-bold tracking-[0.18em] text-[#d4a574] uppercase">Learn</p>
        <div className="mt-3">
          <PortalNav items={learnerNav} label="Learner" />
        </div>
        <div className="mt-auto portal-panel p-4">
          <p className="text-sm font-semibold text-[#f4efe6]">{name}</p>
          <p className="mt-1 text-xs break-all text-[#cbbfae]">{email}</p>
          <SignOutButton className="mt-4 text-sm font-semibold text-[#e4c39a] disabled:opacity-60" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-[#d4a574]/25 bg-[#0b1011]/92 px-4 py-3 backdrop-blur-md lg:px-8">
          <div className="flex min-w-0 items-center gap-3 lg:hidden">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "border-[#d4a574]/40 bg-transparent text-[#f4efe6]",
                )}
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100%,18rem)] border-[#d4a574]/30 bg-[#0b1011] text-[#f4efe6]">
                <SheetHeader>
                  <SheetTitle className="text-left text-base leading-snug text-[#f4efe6]">
                    {brand.logoName}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <PortalNav items={learnerNav} label="Learner" onNavigate={() => setMenuOpen(false)} />
                </div>
                <div className="mt-6 border-t border-[#d4a574]/20 px-3 pt-4">
                  <p className="text-sm font-semibold text-[#f4efe6]">{name}</p>
                  <p className="mt-1 text-xs break-all text-[#cbbfae]">{email}</p>
                  <SignOutButton className="mt-3 min-h-10 text-sm font-semibold text-[#e4c39a] disabled:opacity-60" />
                </div>
              </SheetContent>
            </Sheet>
            <BrandLockup href="/student/dashboard" compact />
          </div>
          <p className="hidden text-sm text-[#cbbfae] lg:block">{name}</p>
          <div className="ml-auto flex shrink-0 items-center" aria-label="Accessibility tools">
            <button type="button" className="grid size-10 place-items-center rounded-full text-[#f4efe6] hover:bg-white/5" aria-label="Increase text size" onClick={() => setTextScale((value) => Math.min(130, value + 10))}>
              <Plus className="size-4" />
            </button>
            <button type="button" className="grid size-10 place-items-center rounded-full text-[#f4efe6] hover:bg-white/5" aria-label="Decrease text size" onClick={() => setTextScale((value) => Math.max(90, value - 10))}>
              <Minus className="size-4" />
            </button>
            <Link href="/student/support" prefetch className="grid size-10 place-items-center rounded-full text-[#f4efe6] hover:bg-white/5" aria-label="Help">
              <HelpCircle className="size-4" />
            </Link>
          </div>
        </header>

        <main className="portal-stage mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-8">{children}</main>
        <footer className="border-t border-[#d4a574]/20 px-4 py-6 text-center text-sm text-[#cbbfae] sm:px-8">
          © 2026 {brand.legalName} ·{" "}
          <Link href="/privacy" className="text-[#f3e2c8] underline">Privacy</Link>
          {" · "}
          <Link href="/safeguarding" className="text-[#f3e2c8] underline">Safeguarding statement</Link>
          <p className="mt-2 text-[11px] text-[#a89886]">{brand.footerTradingNote}</p>
        </footer>
      </div>
    </div>
  );
}

function BrandLockup({ href, compact = false }: { href: string; compact?: boolean }) {
  return (
    <Link href={href} className="inline-flex min-w-0 items-center gap-2.5">
      <LogoMark className={cn(compact ? "size-10 shrink-0" : "size-16")} />
      <span className={cn("min-w-0 text-left", compact && "max-[419px]:hidden")}>
        <span className={cn("block font-heading leading-none font-semibold tracking-tight whitespace-nowrap text-[#f7f3ea]", compact ? "text-sm" : "text-base")}>
          {brand.logoName}
        </span>
        <span className="mt-1 block text-[11px] leading-none text-[#d4a574]">For even better experiences</span>
      </span>
    </Link>
  );
}
