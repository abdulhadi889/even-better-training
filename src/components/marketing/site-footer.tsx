import Image from "next/image";
import Link from "next/link";
import { brand, footerLinks } from "@/config/brand";
import { companyDisclosureLines } from "@/lib/legal/disclaimers";
import { SceneCanvas } from "@/components/motion/scene-canvas";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#041416] text-slate-300">
      <SceneCanvas variant="subtle" className="z-0 opacity-50" />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src={brand.logoSrc}
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-full object-cover ring-2 ring-teal-400/40"
            />
            <span className="font-heading text-lg font-bold text-white">{brand.shortName}</span>
          </Link>
          <p className="text-xs font-semibold tracking-[0.16em] text-orange-300 uppercase">
            {brand.tagline}
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-slate-400">{brand.description}</p>
          <p className="text-xs text-slate-500">{brand.poweredBy}</p>
        </div>

        <FooterColumn title="Learn" links={footerLinks.learn} />
        <FooterColumn title="Company" links={footerLinks.company} />
        <FooterColumn title="Support & legal" links={footerLinks.legal} />
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-xs leading-relaxed text-slate-500 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <p>
              © 2026 {brand.legalName}. Trading as {brand.name}.
            </p>
            <p>
              {brand.contactEmail} · {brand.address}
            </p>
          </div>
          <p className="max-w-4xl text-[11px]">
            {companyDisclosureLines().join(" · ")} ·{" "}
            <Link href="/company" className="text-orange-200 underline hover:text-orange-100">
              Full company information
            </Link>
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
      <h2 className="mb-4 text-sm font-bold tracking-[0.16em] text-orange-300 uppercase">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link href={link.href} className="text-sm text-slate-400 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
