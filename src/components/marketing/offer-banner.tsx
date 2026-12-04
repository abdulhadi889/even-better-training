"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { pickOffer, seasonalOffers, type SeasonalOffer } from "@/config/offers";

function useCurrentOffer() {
  const [offer, setOffer] = useState<SeasonalOffer | null>(seasonalOffers[0] ?? null);

  useEffect(() => {
    setOffer(pickOffer(Date.now()));
  }, []);

  return offer;
}

function splitRemaining(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function OfferClock({ endsAt, size = "lg" }: { endsAt: string; size?: "lg" | "sm" }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(endsAt).getTime();
    const tick = () => setRemaining(Math.max(0, end - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [endsAt]);

  const parts = remaining == null ? null : splitRemaining(remaining);
  const seconds = parts?.seconds ?? 0;
  const units = [
    ["Days", parts?.days],
    ["Hours", parts?.hours],
    ["Min", parts?.minutes],
  ] as const;
  const face = size === "lg" ? "size-24" : "size-16";
  const box = size === "lg" ? "min-w-[4.2rem] px-2 py-2 sm:min-w-[4.6rem]" : "min-w-[3.2rem] px-1.5 py-1.5";
  const digit = size === "lg" ? "text-2xl sm:text-3xl" : "text-lg";
  const sweep = (seconds / 60) * 264;

  return (
    <div className="flex items-center gap-2 sm:gap-3" role="timer" aria-label="Time left on this offer">
      {units.map(([label, value]) => (
        <div
          key={label}
          className={`rounded-2xl border border-[#d4a574]/35 bg-[#12181a] text-center ${box}`}
        >
          <p className={`font-heading leading-none font-bold tabular-nums text-[#f4efe6] ${digit}`}>
            {value == null ? "00" : pad(value)}
          </p>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-[#e4c39a] uppercase">
            {label}
          </p>
        </div>
      ))}
      <div className={`relative grid place-items-center ${face}`}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="#12181a" stroke="rgba(212,165,116,0.28)" strokeWidth="5" />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#e4c39a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${sweep} 264`}
          />
        </svg>
        <div className="relative text-center">
          <p className={`font-heading leading-none font-bold tabular-nums text-[#f4efe6] ${size === "lg" ? "text-2xl" : "text-lg"}`}>
            {parts == null ? "00" : pad(seconds)}
          </p>
          <p className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#e4c39a] uppercase">Sec</p>
        </div>
      </div>
    </div>
  );
}

export function OfferCopy({ offer, large = false }: { offer: SeasonalOffer; large?: boolean }) {
  const christmas = offer.id.startsWith("christmas");
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-[0.22em] text-[#e4c39a] uppercase">
        {christmas ? "Christmas Special Offer" : `${offer.occasion} present`}
      </p>
      <p
        className={`font-heading leading-[0.9] font-bold tracking-tight text-[#f4efe6] ${
          large ? "mt-1 text-5xl sm:text-6xl" : "mt-1 text-3xl sm:text-4xl"
        }`}
      >
        {offer.discount}{" "}
        <span className="text-[#e4c39a]">off</span>
      </p>
      <p className={`max-w-md text-[#d7cfc3] ${large ? "mt-3 text-base" : "mt-2 text-sm"}`}>
        {christmas ? (
          <>
            <span className="mr-2 font-semibold text-slate-500 line-through">£10</span>
            <span className="font-bold text-[#f4efe6]">£5 per course.</span> CPD Accredited. {offer.endsLabel}.
          </>
        ) : (
          <>
            {offer.discount} discount offer as {offer.message.replace(/^A /, "a ")}. {offer.endsLabel}.
          </>
        )}
      </p>
    </div>
  );
}

export function OfferHero() {
  const offer = useCurrentOffer();
  if (!offer) return null;

  return (
    <div className="flex flex-wrap items-center gap-5">
      <OfferCopy offer={offer} large />
      <OfferClock endsAt={offer.endsAt} />
    </div>
  );
}

export function OfferNote() {
  const offer = useCurrentOffer();
  return (
    <p className="mt-5 text-sm text-[#d7cfc3]">
      {offer
        ? offer.id.startsWith("christmas")
          ? "Christmas Special Offer: £10, now £5 per CPD Accredited course, until Christmas Day. "
          : `${offer.discount} off until ${offer.endsLabel.replace("Offer ends ", "")}. `
        : "Training courses and bespoke packages. "}
      <Link href="/pricing" className="text-[#e4c39a] underline">
        T&Cs apply
      </Link>
    </p>
  );
}

export function OfferStripes() {
  const offer = useCurrentOffer();
  if (!offer) return null;
  return <div className="sale-stripe" />;
}

export function SaleBanner() {
  const pathname = usePathname();
  const offer = useCurrentOffer();
  if (!offer || pathname === "/" || pathname === "") return null;
  const christmas = offer.id.startsWith("christmas");

  return (
    <section
      aria-label={christmas ? "Christmas Special Offer" : `${offer.occasion} offer`}
      className={christmas ? "bg-[#10241c] text-[#f4efe6]" : "bg-[#12181a] text-[#f4efe6]"}
    >
      <div className={christmas ? "sale-stripe sale-stripe-christmas" : "sale-stripe"} />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <OfferCopy offer={offer} />
        <OfferClock endsAt={offer.endsAt} size="sm" />
        <Link
          href={offer.href}
          className="btn-gold inline-flex items-center rounded-full px-4 py-2 text-sm font-bold"
        >
          Browse courses
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
      <div className={christmas ? "sale-stripe sale-stripe-christmas" : "sale-stripe"} />
    </section>
  );
}
