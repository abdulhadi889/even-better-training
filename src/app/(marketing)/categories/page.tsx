import type { Metadata } from "next";
import Link from "next/link";
import { categories, courses } from "@/data/marketing";
import { Section, SectionHeading } from "@/components/marketing/section";

export const metadata: Metadata = {
  title: "Training categories",
  description: "Browse Positive Futures training by industry and skill area.",
};

export default function CategoriesPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Categories"
        title="Training categories"
        description="Industry-focused course groups for UK professional development."
      />
      <div className="space-y-8">
        {categories.map((category) => {
          const related = courses.filter((c) => c.categorySlug === category.slug);
          return (
            <section
              key={category.slug}
              id={category.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-[var(--eb-navy)]">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{category.description}</p>
                </div>
                <Link
                  href={`/courses?category=${category.slug}`}
                  className="text-sm font-medium text-[var(--eb-royal)] hover:underline"
                >
                  View in catalogue
                </Link>
              </div>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {related.length === 0 ? (
                  <li className="text-sm text-slate-500">Courses coming soon.</li>
                ) : (
                  related.map((course) => (
                    <li key={course.id}>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="text-sm font-medium text-slate-700 hover:text-[var(--eb-navy)]"
                      >
                        {course.title}
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
