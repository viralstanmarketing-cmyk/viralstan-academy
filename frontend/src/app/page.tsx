import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Laptop,
  MessageCircle,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HomeHeroAndStrip } from "@/components/HomeHeroAndStrip";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { getPublicCategories, getPublicCourses } from "@/lib/api-client";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export default async function HomePage() {
  const [categories, allCourses] = await Promise.all([
    getPublicCategories(),
    getPublicCourses(),
  ]);

  const featuredCourses = allCourses.filter((c) => c.isFeatured).slice(0, 6);
  const courseOptions = allCourses.map((c) => ({ id: c.id, title: c.title }));

  return (
    <div>
      {/* Hero + Scrolling Highlights Strip (GSAP) */}
      <HomeHeroAndStrip
        totalCoursesCount={allCourses.length}
        categoriesCount={categories.length}
      />

      {/* About Academy Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              About Viralstan Academy
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Built to turn learners into confident digital practitioners.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Viralstan Academy delivers structured, hands-on training backed by active industry
              practitioners. Instead of outdated slides, students work directly on ad managers, SEO
              audits, WordPress &amp; Shopify storefronts, AI creative suites, and Amazon Seller
              Central workflows.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Students",
                "Job Seekers",
                "Working Professionals",
                "Freelancers",
                "Business Owners",
              ].map((audience) => (
                <span
                  key={audience}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1E293B]"
                >
                  <Users className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                  {audience}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2546F0] hover:underline"
              >
                Meet our trainers and teaching approach
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                Online &amp; Classroom
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Join interactive live online cohorts from anywhere or attend classroom sessions in
                Mohali.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                AI in Every Track
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Learn modern AI workflows for research, ad variations, graphic design, video
                editing, and web builds.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                Portfolio Projects
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Graduate with real campaign blueprints, SEO audits, storefronts, and marketplace
                case studies.
              </p>
            </div>

            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                Small Cohort Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Weekly doubt-clearing clinics, assignment reviews, and tailored guidance for jobs
                or freelancing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Course Category Cards (01..05) */}
      <section className="border-y border-[#D8E0FB] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
                Course Categories
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Five focused pathways to match your goal.
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
            >
              Browse All Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const count = allCourses.filter((c) => c.categorySlug === cat.slug).length;
              return (
                <Link
                  key={cat.id}
                  href={`/courses?category=${cat.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-[#D8E0FB] bg-[#F4F6FF]/65 p-7 transition hover:-translate-y-1 hover:border-[#2546F0]/50 hover:bg-white hover:shadow-lg"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#E9EEFF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2546F0]">
                      {cat.shortLabel}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#0F172A] group-hover:text-[#2546F0]">
                      {cat.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D8E0FB] pt-4 text-sm font-semibold text-[#0F172A]">
                    <span>{count} Courses</span>
                    <span className="inline-flex items-center gap-1.5 text-[#2546F0]">
                      Explore track
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              Popular Picks
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Featured courses &amp; flagship programs
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2546F0] hover:underline"
          >
            See full catalog ({allCourses.length})
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <article
              key={course.id}
              className="flex flex-col justify-between rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xs transition hover:border-[#2546F0]/40 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                    {course.categoryName}
                  </span>
                  {course.badge && (
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                      {course.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                  <Link href={`/courses/${course.slug}`} className="hover:text-[#2546F0]">
                    {course.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {course.shortSummary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E9EEFF] pt-4 text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#475569]">
                  <Clock className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                  {course.duration}
                </span>
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#2546F0] hover:underline"
                >
                  Course Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Student Work Showcase */}
      <section className="border-y border-[#D8E0FB] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              Student Work &amp; Labs
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Real deliverables built inside every cohort.
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Every learner completes guided practical assignments reviewed by trainers—so your
              skills are backed by tangible work.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.studentWork.map((work) => (
              <div
                key={work.id}
                className="flex flex-col justify-between rounded-3xl border border-[#D8E0FB] bg-[#F4F6FF]/70 p-6"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2546F0]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {work.category}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                    {work.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{work.summary}</p>
                </div>
                <div className="mt-5 border-t border-[#D8E0FB] pt-3 text-xs font-semibold text-[#0F172A]">
                  Deliverable: {work.deliverable}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Slider (Framer Motion) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
            Learner Stories
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Hear from Viralstan Academy students
          </h2>
        </div>

        <TestimonialSlider items={siteConfig.testimonials} />
      </section>

      {/* Strong Closing Call To Action + Enquiry Form */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-[#1E293B] bg-[#0B1120] p-6 text-white shadow-xl sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                Admissions Open
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to start your next skill track?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Get complete batch schedules, syllabus PDFs, fee details, and personalized guidance
                on whether online live or classroom batches suit you best.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Free 1-on-1 career &amp; course counselling call
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Weekday &amp; weekend batch flexibility
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Direct WhatsApp &amp; phone support
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-100"
              >
                <PhoneCall className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 text-[#0F172A] sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Quick Course Enquiry
            </h3>
            <p className="mt-1 mb-5 text-sm text-[#475569]">
              Share your details and our team will reach out with upcoming batch dates.
            </p>
            <EnquiryForm courses={courseOptions} sourcePage="/" compact />
          </div>
        </div>
      </section>
    </div>
  );
}
