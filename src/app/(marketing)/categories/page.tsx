import type { Metadata } from "next";
import Link from "next/link";
import { categories, courses } from "@/data/marketing";
import { getCategoryColor } from "@/config/colors";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Training categories",
  description: "Browse Even Better Training training by industry and skill area.",
};

export default function CategoriesPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="section"
        eyebrow="Training areas"
        title="Categories built for real UK pathways"
        description="Categories refill automatically when SCORM course bundles are uploaded to the library."
        ctas={[
          { href: "/admin/scorm", label: "Upload course bundle", variant: "secondary" },
          { href: "/courses", label: "Browse catalogue", variant: "ghost" },
        ]}
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        {categories.length === 0 ? (
          <div
            data-animate="fade-up"
            className="glass-panel rounded-[1.75rem] border-dashed px-6 py-14 text-center"
          >
            <p className="font-heading text-xl font-bold text-white">No categories yet</p>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
              Previous courses were removed. Upload SCORM zip bundles to rebuild the catalogue.
            </p>
          </div>
        ) : null}
        <div data-animate="stagger" className="space-y-6">
          {categories.map((category) => {
            const related = courses.filter((c) => c.categorySlug === category.slug);
            const color = getCategoryColor(category.slug);
            return (
              <section
                key={category.slug}
                id={category.slug}
                className="hover-lift scroll-mt-28 overflow-hidden rounded-[1.75rem] glass-panel"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${color.from}, ${color.to})` }}
                />
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="font-heading text-2xl font-bold text-white">{category.name}</h2>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                        {category.description}
                      </p>
                    </div>
                    <Link href="/courses" className="text-sm font-bold text-amber-200 hover:underline">
                      View in catalogue
                    </Link>
                  </div>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {related.length === 0 ? (
                      <li className="rounded-xl border border-dashed border-white/15 px-4 py-6 text-sm text-slate-500">
                        Courses coming soon in this area.
                      </li>
                    ) : (
                      related.map((course) => (
                        <li key={course.id}>
                          <Link
                            href={`/courses/${course.slug}`}
                            className="block rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-400/40 hover:bg-amber-400/10"
                          >
                            {course.title}
                            <span className="mt-1 block text-xs font-medium text-slate-500">
                              {course.durationHours} learning hours · {course.durationHours} learning points
                            </span>
                          </Link>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
