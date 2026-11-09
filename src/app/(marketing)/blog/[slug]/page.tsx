import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogBySlug } from "@/data/marketing";
import { PageHero } from "@/components/marketing/page-hero";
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
    <div className="pft-page-enter">
      <PageHero
        scene="subtle"
        eyebrow={post.category}
        title={post.title}
        description={`${formatUkDate(post.date)} · ${post.author}`}
        ctas={[{ href: "/blog", label: "Back to blog", variant: "secondary" }]}
      />

      <Section tone="mist" className="pt-4 sm:pt-6">
        <article
          data-animate="fade-up"
          className="glass-panel max-w-3xl space-y-5 rounded-[1.75rem] p-6 text-[15px] leading-relaxed text-slate-300 sm:p-10"
        >
          <p>{post.excerpt}</p>
          <p>
            This article is part of the Positive Futures Training resource library. Full
            CMS-managed blog content will be editable from the admin panel in a later phase.
          </p>
          <p>
            Positive Futures Training provides professional training and completion certificates.
            Unless a course explicitly states otherwise, certificates are not Ofqual-regulated
            qualifications.
          </p>
          <p>
            <Link href="/cpd-certificates" className="font-bold text-amber-200 underline">
              Read CPD & certificate guidance
            </Link>
          </p>
        </article>
      </Section>
    </div>
  );
}
