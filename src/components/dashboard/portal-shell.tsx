"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { brand, adminNav, trainerNav } from "@/config/brand";
import { LogoMark } from "@/components/marketing/logo";
import { PaymentNotice } from "@/components/dashboard/payment-notice";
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

export function PortalShell({
  product,
  title,
  email,
  roles,
  portal = "admin",
  children,
}: {
  product: string;
  title: string;
  email: string;
  roles: string[];
  portal?: "admin" | "instructor";
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = portal === "instructor" ? trainerNav : adminNav;
  const home = portal === "instructor" ? "/instructor/dashboard" : "/admin/dashboard";

  return (
    <div className="portal-app min-h-svh lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="hidden border-r border-[#d4a574]/20 bg-[#0b1011] lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:px-5 lg:py-6">
        <Link href={home} className="inline-flex min-w-0 items-center gap-2.5">
          <LogoMark className="size-16" />
          <span className="min-w-0 text-left">
            <span className="block font-heading text-base leading-none font-semibold tracking-tight text-[#f7f3ea]">{brand.logoName}</span>
            <span className="mt-1 block text-[11px] leading-none text-[#d4a574]">For even better experiences</span>
          </span>
        </Link>
        <p className="mt-8 text-[11px] font-bold tracking-[0.18em] text-[#d4a574] uppercase">{product}</p>
        <div className="mt-3">
          <PortalNav items={nav} label={product} />
        </div>
        <div className="portal-panel mt-auto p-4">
          <p className="text-sm font-semibold text-[#f4efe6]">{title}</p>
          <p className="mt-1 text-xs break-all text-[#cbbfae]">{email}</p>
          <p className="mt-2 text-[11px] tracking-wide text-[#d4a574] uppercase">{roles.join(" · ") || "No role"}</p>
          <SignOutButton className="mt-4 text-sm font-semibold text-[#e4c39a] disabled:opacity-60" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-[#d4a574]/25 bg-[#0b1011]/92 px-4 py-3 backdrop-blur-md lg:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className={cn(buttonVariants({ variant: "outline", size: "icon" }), "border-[#d4a574]/40 bg-transparent text-[#f4efe6]")}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100%,18rem)] border-[#d4a574]/30 bg-[#0b1011] text-[#f4efe6]">
              <SheetHeader>
                <SheetTitle className="text-left text-base text-[#f4efe6]">{brand.logoName}</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <PortalNav items={nav} label={product} onNavigate={() => setMenuOpen(false)} />
              </div>
              <div className="mt-6 border-t border-[#d4a574]/20 px-3 pt-4">
                <p className="text-sm font-semibold text-[#f4efe6]">{title}</p>
                <p className="mt-1 text-xs break-all text-[#cbbfae]">{email}</p>
                <SignOutButton className="mt-3 min-h-10 text-sm font-semibold text-[#e4c39a] disabled:opacity-60" />
              </div>
            </SheetContent>
          </Sheet>
          <p className="text-sm font-semibold text-[#f4efe6]">{product}</p>
        </header>
        <main className="portal-stage mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-8">
          {portal === "admin" ? <PaymentNotice /> : null}
          {children}
        </main>
        <footer className="px-4 pb-8 text-center text-[11px] text-[#a89886] sm:px-8">
          {brand.footerTradingNote}
        </footer>
      </div>
    </div>
  );
}
