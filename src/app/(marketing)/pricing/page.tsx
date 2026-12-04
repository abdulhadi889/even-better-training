import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CourseCatalogue, CoursePackages, PricingTrust } from "@/components/marketing/course-packages";

export const metadata: Metadata = {
  title: "Pricing",
  description: `${brand.name} course packages. Pay by UK bank transfer.`,
};

export default function PricingPage() {
  return (
    <div className="bg-[#f4f6fb] text-[#1a2744]">
      <section className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#5b4fc7] uppercase">Pricing</p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#1a2744] sm:text-5xl">
          Simple plans. Clear offers.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4b5a70]">
          Christmas Special Offer: every CPD Accredited course is £10, now £5 (50% off). Or save with the £59 bundle, or use the free organisation plan for teams. Paid plans
          use bank transfer to hello@evenbettertraining.co.uk.
        </p>
        <div className="mt-10">
          <PricingTrust />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
        <CoursePackages />
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#4b5a70]">
          After you pay for a learner plan, upload the receipt or screenshot. When an admin approves it, your courses open.
          Organisations can allocate seats and training for free in the{" "}
          <Link href="/business/login" className="font-bold text-[#5b4fc7] underline">
            Organisation Portal
          </Link>
          . See{" "}
          <Link href="/refunds" className="font-bold text-[#5b4fc7] underline">
            Refunds & cancellations
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#5b4fc7] uppercase">Courses</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#1a2744]">Browse the catalogue</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4b5a70]">
              Each course is £10, with 50% off for Christmas, so you pay £5. Courses are CPD Accredited. Or take ten for £59.
            </p>
          </div>
          <Link href="/courses" className="text-sm font-bold text-[#5b4fc7] underline">
            Full course list
          </Link>
        </div>
        <CourseCatalogue />
      </section>
    </div>
  );
}
