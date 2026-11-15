"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function PortalNav({
  items,
  label = "Portal",
}: {
  items: readonly { href: string; label: string }[];
  label?: string;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1" aria-label={label}>
      {items.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            className={cn(
              "rounded-xl px-3 py-2.5 text-sm font-semibold transition",
              active
                ? "bg-[#d4a574]/15 text-[#f3e2c8]"
                : "text-[#d7cfc3] hover:bg-white/5 hover:text-[#f4efe6]",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
