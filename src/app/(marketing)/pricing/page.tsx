import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/config/brand";
import { CourseCatalogue, CoursePackages, PricingTrust } from "@/components/marketing/course-packages";

export const metadata: Metadata = {
  title: "Pricing",
  description: `${brand.name} course packages. Every paid package uses the same bank transfer.`,
};

export default function PricingPage() {
  return (
    <div className="bg-[#f4f6fb] text-[#1a2744]">
      <section className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-16">
        <p className="text-xs font-bold tracking-[0.18em] text-[#5b4fc7] uppercase">Price list</p>
        <h1 className="mt-3 font-heading text-4xl font-bold text-[#1a2744] sm:text-5xl">Plans for every learner</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4b5a70]">
          Pay for one course, a 10 in 1 bundle, or a corporate package. Every paid package opens the same bank-transfer page.
        </p>
        <div className="mt-10">
          <PricingTrust />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
        <CoursePackages />
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#4b5a70]">
          Send the amount on the package, upload the screenshot, and an admin accepts it before the courses open. See{" "}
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
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#1a2744]">Start a course</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4b5a70]">
              Each course is £49 on its own. Ten courses together are £199.
            </p>
          </div>
          <Link href="/courses" className="text-sm font-bold text-[#5b4fc7] underline">
            Browse the full list
          </Link>
        </div>
        <CourseCatalogue />
      </section>
    </div>
  );
}
