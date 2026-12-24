import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  GraduationCap,
  HelpCircle,
  IndianRupee,
  Laptop,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { courseSchema, faqSchema, pageSocial } from "@/lib/seo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicCourseBySlug, getPublicCourses } from "@/lib/api-client";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const MODE_LABELS = {
  ONLINE: "Online Live",
  CLASSROOM: "Classroom (Mohali)",
  HYBRID: "Online Live & Classroom",
} as const;

export async function generateStaticParams() {
  const courses = await getPublicCourses();
  const params = courses.map((course) => ({ slug: course.slug }));
  // Next.js 16 (Cache Components) fails the build on an empty array, e.g. when the
  // API is unreachable at build time or no courses exist yet. Unknown slugs resolve to notFound().
  return params.length > 0 ? params : [{ slug: "__placeholder__" }];
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const course = await getPublicCourseBySlug(slug);
  if (!course) {
    return { title: "Course Not Found" };
  }
  return {
    title: course.title,
    description: course.shortSummary,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
    openGraph: {
      title: `${course.title} | ${siteConfig.name}`,
      description: course.shortSummary,
      url: `/courses/${course.slug}`,
    },
    twitter: pageSocial({
      title: `${course.title} | ${siteConfig.name}`,
      description: course.shortSummary,
      path: `/courses/${course.slug}`,
    }).twitter,
  };
}

export default async function CourseDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const [course, allCourses] = await Promise.all([
    getPublicCourseBySlug(slug),
    getPublicCourses(),
  ]);

  if (!course) {
    notFound();
  }

  const courseOptions = allCourses.map((c) => ({ id: c.id, title: c.title }));

  return (
    <PageMotionWrapper>
      <JsonLd
        data={[
          courseSchema(course),
          ...(course.faqs.length > 0
            ? [faqSchema(course.faqs.map((f) => ({ question: f.question, answer: f.answer })))]
            : []),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          className="mb-5"
          crumbs={[
            { name: "Courses", path: "/courses" },
            { name: course.title, path: `/courses/${course.slug}` },
          ]}
        />
        <Link
          href={`/courses?category=${course.categorySlug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2546F0] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to {course.categoryName} Courses
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          {/* Left Main Course Details */}
          <div className="space-y-10 lg:col-span-7">
            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xs sm:p-9">
              {course.imageUrl && (
                <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]">
                  <Image
                    src={course.imageUrl}
                    alt={course.title}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#E9EEFF] px-3.5 py-1 text-xs font-semibold text-[#2546F0]">
                  {course.categoryName}
                </span>
                {course.badge && (
                  <span className="rounded-full bg-sky-100 px-3.5 py-1 text-xs font-semibold text-sky-800">
                    {course.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {course.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
                {course.description}
              </p>

              {/* Key Facts Grid */}
              <div className="mt-7 grid gap-4 rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/80 p-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Duration
                    </p>
                    <p className="font-display text-base font-bold text-[#0F172A]">
                      {course.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  {course.mode === "ONLINE" ? (
                    <Laptop className="mt-0.5 h-5 w-5 text-[#2546F0]" aria-hidden="true" />
                  ) : (
                    <MapPin className="mt-0.5 h-5 w-5 text-[#2546F0]" aria-hidden="true" />
                  )}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Training Mode
                    </p>
                    <p className="font-display text-base font-bold text-[#0F172A]">
                      {MODE_LABELS[course.mode]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee className="mt-0.5 h-5 w-5 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Program Fee
                    </p>
                    <p className="font-display text-base font-bold text-[#0F172A]">{course.fee}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Skill Level
                    </p>
                    <p className="font-display text-base font-bold text-[#0F172A]">
                      {course.level}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Outcomes */}
            <section className="rounded-3xl border border-[#D8E0FB] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                What you will learn &amp; build
              </h2>
              <ul className="mt-5 space-y-3.5">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm text-[#334155] sm:text-base">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2546F0]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Syllabus */}
            <section className="rounded-3xl border border-[#D8E0FB] bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Course Syllabus
              </h2>
              <div className="mt-6 space-y-4">
                {course.syllabus.map((mod) => (
                  <div
                    key={mod.module}
                    className="rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/60 p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2546F0]">
                      {mod.module}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0F172A]">
                      {mod.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2546F0]"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            {course.faqs.length > 0 && (
              <section className="rounded-3xl border border-[#D8E0FB] bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 space-y-4">
                  {course.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/50 p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-[#0F172A]">
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="h-4 w-4 shrink-0 text-[#2546F0]" aria-hidden="true" />
                          {faq.question}
                        </span>
                        <span className="text-lg font-semibold text-[#2546F0] group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sticky Enquiry Form */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-lg shadow-[#2546F0]/5 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2546F0]">
                Next Batch Enquiry
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#0F172A]">
                Enquire for {course.title}
              </h2>
              <p className="mt-2 mb-6 text-sm text-[#475569]">
                Leave your contact details to get the detailed brochure, batch timings, and fee
                options.
              </p>

              <EnquiryForm
                courses={courseOptions}
                defaultCourseId={course.id}
                defaultCourseName={course.title}
                sourcePage={`/courses/${course.slug}`}
              />

              <div className="mt-6 rounded-2xl border border-[#E9EEFF] bg-[#F4F6FF] p-4 text-xs text-[#475569]">
                Prefer a quick chat first?{" "}
                <a
                  href={getWhatsAppUrl(
                    `Hi Viralstan Academy, please share batch timings and fee details for ${course.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Message admissions on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PageMotionWrapper>
  );
}
