"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { brand, businessNav } from "@/config/brand";
import type { OrgBoardView } from "@/components/business/org-portal-board";
import { LogoMark } from "@/components/marketing/logo";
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

function BusinessNav({
  activeView,
  onViewChange,
  onNavigate,
}: {
  activeView: OrgBoardView;
  onViewChange: (view: OrgBoardView) => void;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Organisation">
      {businessNav.map((item) => {
        const active = activeView === item.view;
        return (
          <button
            key={item.view + item.label}
            type="button"
            onClick={() => {
              onViewChange(item.view);
              onNavigate?.();
            }}
            className={cn(
              "rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition",
              active
                ? "bg-teal-400/15 text-teal-100"
                : "text-[#d7cfc3] hover:bg-white/5 hover:text-[#f4efe6]",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export function BusinessShell({
  email,
  name,
  orgName,
  packageLabel,
  activeView = "overview",
  onViewChange,
  children,
}: {
  email: string;
  name: string;
  orgName: string;
  packageLabel: string;
  activeView?: OrgBoardView;
  onViewChange?: (view: OrgBoardView) => void;
  children: React.ReactNode;
}) {
  const changeView = onViewChange ?? (() => undefined);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="portal-app org-portal min-h-svh lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="hidden border-r border-teal-400/15 bg-[#071112] lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:px-5 lg:py-6">
        <button
          type="button"
          onClick={() => changeView("overview")}
          className="inline-flex min-w-0 items-center gap-2.5 text-left"
        >
          <LogoMark className="size-14" />
          <span className="min-w-0 text-left">
            <span className="block font-heading text-base leading-none font-semibold tracking-tight text-[#f7f3ea]">
              {brand.logoName}
            </span>
            <span className="mt-1.5 block text-[11px] leading-none text-teal-300/90">
              Organisation Portal
            </span>
          </span>
        </button>

        <div className="mt-8 rounded-2xl border border-teal-400/20 bg-teal-400/5 px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.18em] text-teal-300/80 uppercase">Workspace</p>
          <p className="mt-1 truncate font-heading text-lg text-[#f4efe6]">{orgName}</p>
          <p className="mt-1 text-xs text-[#9fc9c2]">{packageLabel}</p>
        </div>

        <p className="mt-8 text-[11px] font-bold tracking-[0.18em] text-teal-300/70 uppercase">Allocate</p>
        <div className="mt-3">
          <BusinessNav activeView={activeView} onViewChange={changeView} />
        </div>

        <div className="portal-panel mt-auto border-teal-400/20 p-4">
          <p className="text-sm font-semibold text-[#f4efe6]">{name}</p>
          <p className="mt-1 text-xs break-all text-[#9fc9c2]">{email}</p>
          <SignOutButton className="mt-4 text-sm font-semibold text-teal-200 disabled:opacity-60" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-teal-400/20 bg-[#071112]/92 px-4 py-3 backdrop-blur-md lg:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "border-teal-400/40 bg-transparent text-[#f4efe6]",
              )}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100%,18rem)] border-teal-400/30 bg-[#071112] text-[#f4efe6]">
              <SheetHeader>
                <SheetTitle className="text-left text-base text-[#f4efe6]">Organisation Portal</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <BusinessNav
                  activeView={activeView}
                  onViewChange={changeView}
                  onNavigate={() => setMenuOpen(false)}
                />
              </div>
              <div className="mt-6 border-t border-teal-400/20 px-3 pt-4">
                <p className="text-sm font-semibold text-[#f4efe6]">{name}</p>
                <p className="mt-1 text-xs break-all text-[#9fc9c2]">{email}</p>
                <SignOutButton className="mt-3 min-h-10 text-sm font-semibold text-teal-200 disabled:opacity-60" />
              </div>
            </SheetContent>
          </Sheet>
          <p className="truncate text-sm font-semibold text-[#f4efe6]">{orgName}</p>
        </header>

        <main className="portal-stage mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-8">{children}</main>
        <footer className="px-4 pb-8 text-center text-[11px] text-[#7f9a94] sm:px-8">
          {brand.footerTradingNote} ·{" "}
          <Link href="/" className="text-teal-200/90 underline">
            evenbettertraining.co.uk
          </Link>
        </footer>
      </div>
    </div>
  );
}
