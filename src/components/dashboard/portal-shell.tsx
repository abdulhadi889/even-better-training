import Image from "next/image";
import Link from "next/link";
import { brand, adminNav, trainerNav } from "@/config/brand";
import { signOut } from "@/features/authentication/actions";
import { buttonVariants } from "@/components/ui/button";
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
  const nav = portal === "instructor" ? trainerNav : adminNav;

  return (
    <div className="min-h-full bg-[var(--eb-surface)]">
      <header className="border-b border-[#234876] bg-[var(--eb-navy)] text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src={brand.logoSrc}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover ring-2 ring-white/70"
            />
            <div>
              <p className="text-xs font-bold tracking-wide text-amber-300 uppercase">{product}</p>
              <p className="text-sm font-bold">{brand.shortName}</p>
            </div>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-white/30 bg-transparent text-white hover:bg-white/10",
              )}
            >
              Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-bold text-[var(--eb-navy)]">{title}</p>
          <p className="mt-1 text-xs break-all text-slate-500">{email}</p>
          <p className="mt-1 text-xs text-slate-400">Roles: {roles.join(", ") || "none"}</p>
          <nav className="mt-5 flex flex-col gap-1" aria-label="Portal">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-bold text-[var(--eb-navy)] hover:bg-orange-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
