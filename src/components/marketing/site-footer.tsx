import Image from "next/image";
import Link from "next/link";
import { brand, footerLinks } from "@/config/brand";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#234876] bg-[var(--eb-navy)] text-slate-200">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src={brand.logoSrc}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover ring-2 ring-white/40"
            />
            <span className="font-heading text-lg font-bold text-white">
              {brand.shortName}
            </span>
          </Link>
          <p className="text-xs text-amber-300">{brand.tagline}</p>
          <p className="max-w-xs text-sm leading-relaxed text-sky-100/90">
            {brand.description}
          </p>
          <p className="text-xs text-sky-200/80">{brand.poweredBy}</p>
        </div>

        <FooterColumn title="Learn" links={footerLinks.learn} />
        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Support & legal" links={footerLinks.legal} />
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-sky-200/80 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © 2026 {brand.cicName}. All rights reserved.
          </p>
          <p>
            {brand.contactEmail} · {brand.address}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold tracking-wide text-amber-300">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link
              href={link.href}
              className="text-sm text-sky-100 transition hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
