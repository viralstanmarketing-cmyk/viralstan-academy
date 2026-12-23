import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicPosts } from "@/lib/api-client";

export const metadata: Metadata = {
  title: "Blog & Career Guides",
  description:
    "Practical guides on digital marketing careers, AI workflows, SEO, paid advertising, freelancing, and Amazon seller growth from Viralstan Academy.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const posts = await getPublicPosts();

  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
            Academy Blog
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            Guides, playbooks &amp; career insights
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Actionable articles written by our mentors to help learners, freelancers, and business
            owners make smarter decisions in digital marketing and e-commerce.
          </p>
        </div>

        {posts.length === 0 && (
          <p className="mt-10 rounded-2xl border border-[#D8E0FB] bg-white p-8 text-center text-[#475569]">
            New articles are coming soon. Check back shortly.
          </p>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-3xl border border-[#D8E0FB] bg-white p-7 shadow-xs transition hover:-translate-y-0.5 hover:border-[#2546F0]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0F172A]">
                  <Link href={`/blog/${post.slug}`} className="hover:text-[#2546F0]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E9EEFF] pt-4 text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                  <User className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                  {post.authorName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2546F0] hover:underline"
              >
                Read Article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </PageMotionWrapper>
  );
}
