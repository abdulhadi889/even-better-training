"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/config/brand";
import { Logo } from "@/components/marketing/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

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
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-[#d4a574]/15 text-[#f3e2c8]"
                    : "text-[#e7e1d6] hover:text-[#f3e2c8]"
                }`}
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
            className="btn-gold hover-lift inline-flex h-10 items-center rounded-full px-4 text-sm font-bold"
          >
            Learner login
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-[#d4a574]/40 text-[#f4efe6] hover:bg-white/5 xl:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav className="border-t border-[#d4a574]/20 px-4 py-3 xl:hidden" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-bold text-[#e7e1d6] hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            prefetch
            onClick={() => setMenuOpen(false)}
            className="block rounded-xl px-3 py-2.5 text-sm font-bold text-[#d4a574] hover:bg-white/5"
          >
            Learner login
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
