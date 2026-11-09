import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogBySlug } from "@/data/marketing";
import { Section } from "@/components/marketing/section";
import { formatUkDate } from "@/lib/format";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <Section>
      <Link href="/blog" className="text-sm font-medium text-[var(--eb-royal)] hover:underline">
        ← Back to blog
      </Link>
      <p className="mt-6 text-xs font-medium tracking-wide text-[var(--eb-teal)] uppercase">
        {post.category}
      </p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-[var(--eb-navy)]">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        {formatUkDate(post.date)} · {post.author}
      </p>
      <div className="prose prose-slate mt-8 max-w-3xl text-sm leading-relaxed text-slate-700">
        <p>{post.excerpt}</p>
        <p className="mt-4">
          This article is part of the Positive Futures Training resource library. Full CMS-managed
          blog content will be editable from the admin panel in a later phase.
        </p>
        <p className="mt-4">
          Positive Futures Training provides professional training and completion certificates.
          Unless a course explicitly states otherwise, certificates are not Ofqual-regulated
          qualifications.
        </p>
      </div>
    </Section>
  );
}
