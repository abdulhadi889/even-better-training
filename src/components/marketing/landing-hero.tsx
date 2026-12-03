import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { brand } from "@/config/brand";
import { OfferHero, OfferNote, OfferStripes } from "@/components/marketing/offer-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const points = [
  "Individuals, care homes, and organisations",
  "Bulk licences and group booking",
  "Jobcentre partnership pathways",
  "Progress reporting and dashboards",
];

export function LandingHero() {
  const [lead, rest] = brand.tagline.split(". ");

  return (
    <section className="relative overflow-hidden bg-[#090d0e] text-[#f4efe6]">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="hero-orb hero-orb-gold" />
        <div className="hero-orb hero-orb-teal" />
      </div>

      <OfferStripes />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-7 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:py-9">
        <div>
          <OfferHero />

          <p className="land-rise mt-6 inline-flex items-center gap-3 text-sm font-semibold text-[#e4c39a]">
            <span className="h-px w-8 bg-[#d4a574]" aria-hidden />
            {brand.legalName}
          </p>
          <h1 className="mt-3 max-w-xl font-heading text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
            <span className="mask-line">
              <span className="mask-line-inner" style={{ animationDelay: "0.12s" }}>
                {lead}.
              </span>
            </span>
            <span className="mask-line">
              <span
                className="mask-line-inner bg-gradient-to-r from-[#f3e2c8] via-[#d4a574] to-[#b8884f] bg-clip-text text-transparent"
                style={{ animationDelay: "0.28s" }}
              >
                {rest}
              </span>
            </span>
          </h1>
          <p className="land-rise land-d2 mt-4 max-w-lg text-base leading-relaxed text-[#c9c2b6]">
            {brand.heroSubheadline}
          </p>
          <div className="land-rise land-d3 mt-6 flex flex-wrap gap-3">
            <Link
              href="/courses"
              className={cn(buttonVariants({ size: "lg" }), "btn-gold h-11 rounded-full px-5 text-base")}
            >
              Browse courses
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/how-to-book"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-full border border-[#d4a574]/40 bg-transparent px-5 text-base font-semibold text-[#f4efe6] hover:border-[#d4a574] hover:bg-[#d4a574]/10",
              )}
            >
              How to book
            </Link>
          </div>
        </div>

        <div className="land-rise land-d2 relative" data-scrub="hero-card">
          <div className="premium-card hero-float-card p-6 sm:p-7">
            <div className="grid grid-cols-3 gap-3 border-b border-white/10 pb-5">
              {[
                ["Online", "Courses"],
                ["Completion", "Certificates"],
                ["UK", "Partnerships"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-heading text-2xl font-bold text-[#f4efe6]">{value}</p>
                  <p className="mt-1 text-[11px] tracking-[0.14em] text-[#d4a574] uppercase">{label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-5 space-y-3">
              {points.map((item, index) => (
                <li
                  key={item}
                  className="land-rise flex items-start gap-3 text-[15px] text-[#e7e1d6]"
                  style={{ animationDelay: `${0.4 + index * 0.08}s` }}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[#d4a574]/50 text-[#d4a574]">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <OfferNote />
          </div>
        </div>
      </div>
      <OfferStripes />
    </section>
  );
}
