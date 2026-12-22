import { Suspense } from "react";
import type { Metadata } from "next";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicCategories, getPublicCourses } from "@/lib/api-client";

export const metadata: Metadata = {
  title: "All Courses & Career Programs",
  description:
    "Browse all Viralstan Academy courses across Programs, Digital Marketing, Creative & Web with AI, Earn Online, and Amazon Seller tracks.",
  alternates: {
    canonical: "/courses",
  },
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
    <CoursesCatalogClient
      categories={categories}
      courses={courses}
      initialCategory={params.category || "all"}
      initialQuery={params.q || ""}
    />
  );
}

export default function CoursesPage(props: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
            Course Catalog
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            Explore all career &amp; skill courses
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Filter by track or search any tool or topic—from flagship Digital Marketing with AI to
            focused Google Ads, Meta Ads, Shopify, Freelancing, and Amazon Seller modules.
          </p>
        </div>

        <div className="mt-10">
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
    </PageMotionWrapper>
  );
}
