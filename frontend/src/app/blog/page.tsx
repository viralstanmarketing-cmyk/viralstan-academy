import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Calendar, Clock, FileText, Sparkles, User } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { itemListSchema, pageSocial, webPageSchema } from "@/lib/seo";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicPosts } from "@/lib/api-client";

export const metadata: Metadata = {
  title: "Blog & Career Guides",
  description:
    "Practical guides on digital marketing careers, AI workflows, SEO, paid advertising, freelancing, and Amazon seller growth from Viralstan Academy.",
  alternates: {
    canonical: "/blog",
  },
  ...pageSocial({
    title: "Blog & Career Guides | Viralstan Academy",
    description:
      "Practical guides on digital marketing careers, AI workflows, SEO, paid advertising, freelancing, and Amazon seller growth from Viralstan Academy.",
    path: "/blog",
  }),
};

export default async function BlogPage() {
  const posts = await getPublicPosts();

  return (
    <PageMotionWrapper>
      <JsonLd
        data={[
          webPageSchema({
            type: "Blog",
            path: "/blog",
            name: "Viralstan Academy Blog",
            description: "Guides, playbooks and career insights from Viralstan Academy mentors.",
          }),
          ...(posts.length
            ? [itemListSchema("Blog articles", posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })))]
            : []),
        ]}
      />
      <Breadcrumbs visible={false} crumbs={[{ name: "Blog", path: "/blog" }]} />
      <section className="relative -mt-[5rem] flex min-h-[56svh] flex-col justify-center overflow-hidden bg-[#0b0b1a] pb-24 pt-[8.5rem] sm:pb-28 sm:pt-[9.5rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_32rem_at_50%_10%,rgba(139,92,246,0.22),transparent_65%),linear-gradient(180deg,rgba(11,11,26,0.65)_0%,#0b0b1a_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#ff2d75]/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#ff7aa8]" aria-hidden="true" />
            Academy Blog
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]">
            Guides, playbooks &amp; <span className="accent-serif text-white">career insights.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Actionable articles written by our mentors to help learners, freelancers, and business
            owners make smarter decisions in digital marketing and e-commerce.
          </p>
        </div>
      </section>

      <div className="bg-gradient-to-b from-[#0b0b1a] via-[#EEF2FF] to-white">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          {posts.length === 0 && (
            <div className="relative z-10 -mt-12 mx-auto flex max-w-2xl flex-col items-center rounded-[1.75rem] border border-[#D8E0FB] bg-white px-6 py-12 text-center shadow-[0_24px_60px_-24px_rgba(37,70,240,0.35)] sm:py-14">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#2546F0] to-[#7c3aed] text-white shadow-lg shadow-[#2546F0]/30">
                <FileText className="h-8 w-8" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#0F172A]">
                Fresh articles are on the way
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
                We haven&apos;t published any articles yet. Meanwhile, explore our courses or talk
                to our team about your career goals.
              </p>
              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:opacity-90"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}

        <div className="relative z-10 -mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D8E0FB] bg-white p-7 shadow-xs transition hover:-translate-y-1 hover:border-[#2546F0]/40 hover:shadow-[0_18px_40px_-18px_rgba(37,70,240,0.35)]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2546F0] via-[#7c3aed] to-[#ff2d75] opacity-0 transition-opacity group-hover:opacity-100" />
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
      </div>
    </PageMotionWrapper>
  );
}
