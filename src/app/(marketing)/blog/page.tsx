import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Section } from "@/components/marketing/section";
import { formatUkDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Training articles and resources from Positive Futures Training.",
};

export default function BlogPage() {
  return (
    <div className="pft-page-enter">
      <PageHero
        scene="subtle"
        eyebrow="Resources"
        title="Training articles and insights"
        description="Practical guidance for learners, managers, and L&D teams."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div data-animate="stagger" className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="hover-lift glass-panel flex h-full flex-col rounded-[1.5rem] p-6"
            >
              <p className="text-xs font-bold tracking-[0.16em] text-teal-300 uppercase">
                {post.category}
              </p>
              <h2 className="mt-3 font-heading text-xl font-bold text-white">
                <Link href={`/blog/${post.slug}`} className="hover:text-amber-200">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{post.excerpt}</p>
              <p className="mt-5 text-xs text-slate-500">
                {formatUkDate(post.date)} · {post.author}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
