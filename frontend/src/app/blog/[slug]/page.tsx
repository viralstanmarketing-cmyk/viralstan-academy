import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock, Sparkles } from "lucide-react";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicPostBySlug, getPublicPosts } from "@/lib/api-client";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { blogPostingSchema, pageSocial } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await getPublicPosts();
  const params = posts.map((post) => ({ slug: post.slug }));
  // Next.js 16 (Cache Components) fails the build on an empty array, e.g. when the
  // API is unreachable at build time or no posts exist yet. Unknown slugs resolve to notFound().
  return params.length > 0 ? params : [{ slug: "__placeholder__" }];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getPublicPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      authors: [post.authorName],
    },
    twitter: pageSocial({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` }).twitter,
  };
}

export default async function BlogDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = await getPublicPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <PageMotionWrapper>
      <JsonLd data={blogPostingSchema(post)} />

      <section className="relative -mt-[5rem] flex flex-col justify-center overflow-hidden bg-[#0b0b1a] pb-28 pt-[8.5rem] sm:pb-32 sm:pt-[9.5rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_32rem_at_50%_10%,rgba(139,92,246,0.22),transparent_65%),linear-gradient(180deg,rgba(11,11,26,0.65)_0%,#0b0b1a_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#ff2d75]/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <Breadcrumbs
            tone="dark"
            className="flex justify-center"
            crumbs={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />

          <div className="mt-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#ff7aa8]" aria-hidden="true" />
              {post.category}
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
            {post.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/85">
            <span className="inline-flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#ff2d75] via-[#8b5cf6] to-[#2546F0] text-xs font-bold text-white">
                {post.authorName.trim().charAt(0).toUpperCase()}
              </span>
              {post.authorName}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#ff7aa8]" aria-hidden="true" />
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
              {post.readTime}
            </span>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <span className="inline-flex items-center gap-2">
                Updated{" "}
                <time dateTime={post.updatedAt}>
                  {new Date(post.updatedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-b from-[#0b0b1a] via-[#EEF2FF] to-white">
        <article className="mx-auto max-w-3xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="relative z-10 -mt-16 space-y-6 rounded-[2rem] border border-[#D8E0FB] bg-white p-7 text-[1.0625rem] leading-[1.85] text-[#1E293B] shadow-[0_24px_60px_-24px_rgba(37,70,240,0.35)] sm:p-12">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[#2546F0]"
                    : undefined
                }
              >
                {para}
              </p>
            ))}
          </div>

          <aside className="relative mt-10 overflow-hidden rounded-[2rem] bg-[#0b0b1a] p-8 text-center text-white shadow-[0_24px_70px_rgba(67,76,180,0.3)] sm:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#ff2d75]/25 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-[#22d3ee]/20 blur-3xl" />
            <h2 className="relative font-display text-2xl font-bold sm:text-3xl">
              Want to learn these skills <span className="accent-serif text-white">hands-on?</span>
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm text-white/75 sm:text-base">
              Explore our upcoming online live and classroom batches.
            </p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/courses" className="hero-cta-primary">
                View Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/blog" className="hero-cta-secondary">
                More Articles
              </Link>
            </div>
          </aside>
        </article>
      </div>
    </PageMotionWrapper>
  );
}
