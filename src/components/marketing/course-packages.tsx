"use client";

import Link from "next/link";
import { Award, Check, Clock3, ShieldCheck } from "lucide-react";
import { studyPackages } from "@/config/packages";
import { cn } from "@/lib/utils";

const planStyles = {
  single: {
    header: "bg-[#e7edf5]",
    title: "text-[#1a2744]",
    button: "bg-[#1a2744] text-white hover:bg-[#243656]",
    check: "text-[#1a2744]",
  },
  bundle: {
    header: "bg-[#f6c453]",
    title: "text-[#1a2744]",
    button: "bg-[#e39b16] text-[#1a1208] hover:bg-[#d38d0d]",
    check: "text-[#b7791f]",
  },
  corporate: {
    header: "bg-[#5b4fc7]",
    title: "text-white",
    button: "bg-[#5b4fc7] text-white hover:bg-[#4c41b3]",
    check: "text-[#5b4fc7]",
  },
} as const;

export function CoursePackages() {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3">
      {studyPackages.map((item, index) => {
        const style = planStyles[item.id];
        return (
          <article
            key={item.id}
            className="pricing-card relative flex h-full flex-col overflow-hidden bg-white text-[#1a2744] shadow-[0_10px_30px_rgba(20,28,45,0.08)]"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="absolute top-3 left-3 z-10 rounded-full bg-[#c62828] px-2.5 py-1 text-[11px] font-bold text-white">
              {"saveLabel" in item ? item.saveLabel : "Offer"}
            </span>
            {item.highlighted ? (
              <span className="absolute top-3 right-3 z-10 rounded-full bg-[#2457d6] px-2.5 py-1 text-[11px] font-bold text-white">
                Best value
              </span>
            ) : null}
            <header className={cn("px-6 py-6 text-center", style.header)}>
              <h2 className={cn("font-heading text-2xl font-bold", style.title)}>{item.name}</h2>
              <p className={cn("mt-2 text-sm leading-relaxed font-medium", style.title)}>{item.description}</p>
            </header>
            <p className="px-6 pt-6 text-center">
              {"compareAtLabel" in item && item.compareAtLabel ? (
                <span className="block text-base font-semibold text-[#8a94a6] line-through">{item.compareAtLabel}</span>
              ) : null}
              <span className="mt-1 block font-heading text-5xl font-bold tracking-tight text-[#1a2744]">{item.priceLabel}</span>
            </p>
            <ul className="mt-5">
              {item.features.map((feature, featureIndex) => (
                <li
                  key={feature}
                  className={cn(
                    "flex items-start gap-3 px-6 py-3 text-sm leading-snug text-[#243044]",
                    featureIndex % 2 === 0 ? "bg-[#f4f7fb]" : "bg-white",
                  )}
                >
                  <Check className={cn("mt-0.5 size-4 shrink-0", style.check)} strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-auto px-6 py-6 text-center">
              <Link
                href={item.amount === "0.00" ? "/business/login" : `/pay?package=${item.id}`}
                className={cn("inline-flex min-w-44 justify-center rounded-md px-5 py-3 text-sm font-bold transition", style.button)}
              >
                {item.amount === "0.00" ? "Start free" : "Pay by bank transfer"}
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function CourseCatalogue() {
  return (
    <div className="min-h-[12rem] rounded-2xl border border-dashed border-[#d5deea] bg-white px-6 py-12 text-center shadow-[0_8px_24px_rgba(20,28,45,0.06)]">
      <p className="font-heading text-2xl font-bold text-[#1a2744]">Course list cleared</p>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4b5a70]">
        Previous courses were removed. Add new ones as SCORM zip bundles in the Admin or Trainer
        SCORM library — they will then appear in the catalogue and learner portals.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/admin/scorm"
          className="inline-flex rounded-md bg-[#5b4fc7] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#4c41b3]"
        >
          Upload course bundle
        </Link>
        <Link
          href="/courses"
          className="inline-flex rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#1a2744] ring-1 ring-[#d5deea] hover:bg-[#f4f7fb]"
        >
          View catalogue
        </Link>
      </div>
    </div>
  );
}

export function PricingTrust() {
  const points = [
    { icon: ShieldCheck, label: "UK bank transfer" },
    { icon: Clock3, label: "Learn in your own time" },
    { icon: Award, label: "Certificate on completion" },
    { icon: Check, label: "Access after confirmation" },
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {points.map((point) => (
        <li key={point.label} className="flex items-center justify-center gap-2 text-center text-sm font-bold text-[#1a2744]">
          <point.icon className="size-5 text-[#5b4fc7]" />
          {point.label}
        </li>
      ))}
    </ul>
  );
}
