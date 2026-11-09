import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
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
        tone="navy"
        eyebrow="Resources"
        title="Training articles and insights"
        description="Practical guidance for learners, managers, and L&D teams."
      />

      <Section tone="mist" className="pt-10 sm:pt-12">
        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delayMs={index * 70}>
              <article className="hover-lift flex h-full flex-col rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(26,54,93,0.35)]">
                <p className="text-xs font-bold tracking-[0.16em] text-[var(--eb-teal)] uppercase">
                  {post.category}
                </p>
                <h2 className="mt-3 font-heading text-xl font-bold text-[var(--eb-navy)]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--eb-sky)]">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                <p className="mt-5 text-xs text-slate-500">
                  {formatUkDate(post.date)} · {post.author}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
