import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/marketing";
import { Section, SectionHeading } from "@/components/marketing/section";
import { formatUkDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Training articles and resources from Positive Futures Training.",
};

export default function BlogPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Resources"
        title="Training articles and insights"
        description="Practical guidance for learners, managers, and L&D teams."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-medium tracking-wide text-[var(--eb-teal)] uppercase">
              {post.category}
            </p>
            <h2 className="mt-3 font-heading text-xl font-semibold text-[var(--eb-navy)]">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
            <p className="mt-4 text-xs text-slate-500">
              {formatUkDate(post.date)} · {post.author}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
