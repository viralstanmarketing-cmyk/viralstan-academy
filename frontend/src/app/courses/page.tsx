import { Suspense } from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { Metadata } from "next";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";
import { CoursesHero } from "@/components/CoursesHero";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { coursesFaqs } from "@/lib/seo-content";
import { itemListSchema, pageSocial, webPageSchema } from "@/lib/seo";
import { getPublicCategories, getPublicCourses } from "@/lib/api-client";

export const metadata: Metadata = {
  title: "All Courses & Career Programs",
  description:
    "Browse all Viralstan Academy courses across Programs, Digital Marketing, Creative & Web with AI, Earn Online, and Amazon Seller tracks.",
  alternates: {
    canonical: "/courses",
  },
  ...pageSocial({
    title: "All Courses & Career Programs | Viralstan Academy",
    description:
      "Browse all Viralstan Academy courses across Programs, Digital Marketing, Creative & Web with AI, Earn Online, and Amazon Seller tracks.",
    path: "/courses",
  }),
};

async function CoursesCatalogLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ category?: string; q?: string }>;
}) {
  const [params, categories, courses] = await Promise.all([
    searchParamsPromise,
    getPublicCategories(),
    getPublicCourses(),
  ]);

  return (
    <>
      <JsonLd
        data={itemListSchema(
          "Viralstan Academy courses",
          courses.map((c) => ({ name: c.title, path: `/courses/${c.slug}` })),
        )}
      />
    <CoursesCatalogClient
      categories={categories}
      courses={courses}
      initialCategory={params.category || "all"}
      initialQuery={params.q || ""}
    />
    </>
  );
}

export default function CoursesPage(props: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  return (
    <PageMotionWrapper>
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          path: "/courses",
          name: "All Courses & Career Programs",
          description:
            "Browse all Viralstan Academy courses across Programs, Digital Marketing, Creative & Web with AI, Earn Online, and Amazon Seller tracks.",
        })}
      />
      <Breadcrumbs visible={false} crumbs={[{ name: "Courses", path: "/courses" }]} />
      <CoursesHero />
      <div className="bg-gradient-to-b from-[#0b0b1a] via-[#EEF2FF] to-white">
      <div id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-24 sm:px-6 sm:pb-20 lg:px-8">
        <div>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-[#D8E0FB] bg-white p-10 text-center text-sm text-[#475569]">
                Loading course catalog...
              </div>
            }
          >
            <CoursesCatalogLoader searchParamsPromise={props.searchParams} />
          </Suspense>
        </div>
      </div>
      </div>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#0b0b1a] px-6 py-12 text-center sm:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#ff2d75]/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-[#22d3ee]/20 blur-3xl" />
          <h2 className="relative font-display text-2xl font-bold text-white sm:text-4xl">
            Not sure which course <span className="accent-serif">fits you?</span>
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
            Talk to our counsellors and get a free course recommendation based on your goals.
          </p>
          <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hero-cta-primary">
              Get Free Guidance
            </a>
            <Link href="/contact" className="hero-cta-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        id="courses-faq"
        eyebrow="Course FAQ"
        title="Questions about our courses"
        items={coursesFaqs}
      />
    </PageMotionWrapper>
  );
}
