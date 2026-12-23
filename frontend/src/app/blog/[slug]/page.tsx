import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicPostBySlug, getPublicPosts } from "@/lib/api-client";
import { siteConfig } from "@/lib/site-config";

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
      publishedTime: post.publishedAt,
      authors: [post.authorName],
    },
  };
}

export default async function BlogDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = await getPublicPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
  };

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <PageMotionWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2546F0] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Articles
        </Link>

        <header className="mt-6 rounded-3xl border border-[#D8E0FB] bg-white p-7 shadow-xs sm:p-10">
          <span className="rounded-full bg-[#E9EEFF] px-3.5 py-1 text-xs font-semibold text-[#2546F0]">
            {post.category}
          </span>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#E9EEFF] pt-5 text-sm text-[#475569]">
            <span className="inline-flex items-center gap-2 font-semibold text-[#0F172A]">
              <User className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
              {post.authorName}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>
        </header>

        <div className="mt-8 space-y-5 rounded-3xl border border-[#D8E0FB] bg-white p-7 text-base leading-relaxed text-[#1E293B] shadow-xs sm:p-10">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <aside className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#D8E0FB] bg-[#E9EEFF]/60 p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Want to learn these skills hands-on?
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Explore our upcoming online live and classroom batches.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2546F0] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1A35C9]"
          >
            View Courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </aside>
      </article>
    </PageMotionWrapper>
  );
}
