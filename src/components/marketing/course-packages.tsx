"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Check, Clock3, ShieldCheck } from "lucide-react";
import { studyPackages } from "@/config/packages";
import { courses } from "@/data/pft-courses";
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
  const filters = useMemo(() => ["All", ...new Set(courses.map((course) => course.category))], []);
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => (filter === "All" ? courses : courses.filter((course) => course.category === filter)),
    [filter],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Course categories">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-bold transition-colors",
              filter === item ? "bg-[#5b4fc7] text-white" : "bg-white text-[#1a2744] ring-1 ring-[#d5deea]",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-5 min-h-[24rem] space-y-3">
        {visible.map((course) => (
          <article
            key={course.id}
            className="grid gap-4 bg-white p-4 shadow-[0_8px_24px_rgba(20,28,45,0.06)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5"
          >
            <div>
              <p className="text-xs font-bold tracking-wide text-[#5b4fc7] uppercase">{course.category}</p>
              <h3 className="mt-1 font-heading text-xl font-bold text-[#1a2744]">{course.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4b5a70]">{course.shortDescription}</p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#5c6b82]">
                <span>{course.durationHours} CPD hours</span>
                <span>Online</span>
                <span>Certificate included</span>
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
              <p>
                <span className="block text-sm font-semibold text-[#8a94a6] line-through">£5</span>
                <span className="block font-heading text-3xl font-bold text-[#1a2744]">£1</span>
                <span className="text-xs font-semibold text-[#5c6b82]">or the £59 bundle</span>
              </p>
              <Link
                href="/pay?package=single"
                className="mt-0 inline-flex rounded-md bg-[#5b4fc7] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#4c41b3] sm:mt-3"
              >
                Pay by bank transfer
              </Link>
            </div>
          </article>
        ))}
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
