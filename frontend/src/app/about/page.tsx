import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  PhoneCall,
  Sparkles,
  Users,
} from "lucide-react";
import { AboutHeroAndStrip } from "@/components/AboutHeroAndStrip";
import { EnquiryModal } from "@/components/EnquiryModal";
import { HomeEffects } from "@/components/HomeEffects";
import { TeachingApproachGrid } from "@/components/TeachingApproachGrid";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getPublicCategories, getPublicCourses } from "@/lib/api-client";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us & Trainers",
  description:
    "Learn about Viralstan Academy's practical teaching approach, small cohort mentorship, and experienced digital marketing, creative, and e-commerce trainers.",
  alternates: {
    canonical: "/about",
  },
};

const learnerProfiles = [
  "College students & fresh graduates seeking job-ready skills",
  "Job seekers & career switchers moving into growth & creative roles",
  "Working professionals upgrading with AI marketing workflows",
  "Freelancers building repeatable client service packages",
  "Business owners & Amazon sellers scaling their own brands",
];

const audienceTags = [
  "Students",
  "Job Seekers",
  "Working Professionals",
  "Freelancers",
  "Business Owners",
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8b5cf6]">
      <span
        className="h-px w-6 bg-gradient-to-r from-[#ff2d75] to-[#8b5cf6]"
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export default async function AboutPage() {
  const [categories, allCourses] = await Promise.all([
    getPublicCategories(),
    getPublicCourses(),
  ]);

  const courseOptions = allCourses.map((c) => ({ id: c.id, title: c.title }));

  return (
    <div className="home-page">
      <HomeEffects />

      {/* Full-bleed Hero + Gradient Marquee Strip */}
      <AboutHeroAndStrip
        totalCoursesCount={allCourses.length}
        categoriesCount={categories.length}
      />

      {/* Section 2: Academy Story & Who We Train */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Eyebrow>Our Story</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
                Closing the gap between theory and{" "}
                <span className="accent-serif">real execution.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-lg">
                Viralstan Academy was built around a simple observation: employers, freelance
                clients, and growing brands care about what you can execute inside real platforms—not
                memorized definitions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Guided by the practical agency standards of{" "}
                <a
                  href={siteConfig.parentBrandUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2546F0] hover:underline"
                >
                  viralstan.com
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                , every track focuses on current tools, structured campaign thinking, and clear
                reporting.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {audienceTags.map((audience) => (
                  <span
                    key={audience}
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#1E293B]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#8b5cf6]" aria-hidden="true" />
                    {audience}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {/* Highlight Batch Card */}
              <div className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#1b1030] via-[#3a1c78] to-[#5b2fc9] p-7 text-white shadow-[0_22px_45px_-18px_rgba(76,60,200,0.55)]">
                <Sparkles
                  className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 text-white/10"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22d3ee]">
                  Batch Formats &amp; Campus
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {siteConfig.contact.teachingModes}
                </h3>
                <div className="mt-4 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7aa8]" aria-hidden="true" />
                    <span>
                      {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" aria-hidden="true" />
                    <span>{siteConfig.contact.timings}</span>
                  </div>
                </div>
              </div>

              {/* Who We Train Card */}
              <div className="rounded-3xl p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b5cf6]">
                  Who We Train
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                  {learnerProfiles.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2d75]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Teaching Approach (Compact Horizontal 2x2 Grid) */}
      <section aria-labelledby="teaching-approach-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2546F0]">
              <span className="h-px w-6 bg-[#2546F0]" aria-hidden="true" />
              Teaching Approach
            </p>
            <h2
              id="teaching-approach-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]"
            >
              How every module is <span className="accent-serif">taught.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
              Structured mentorship blending live tool execution, practical AI workflows, and
              portfolio-ready deliverables.
            </p>
          </div>

          <TeachingApproachGrid />
        </div>
      </section>

      {/* Section 4: Mentors & Trainers */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Mentors &amp; Trainers</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
                Learn from hands-on <span className="accent-serif">practitioners.</span>
              </h2>
              <p className="mt-3 text-sm text-[#475569] sm:text-base">
                Trainer profiles below are configured in our academy directory and ready to be
                updated with final faculty bios before launch.
              </p>
            </div>

            <div className="glass-pill inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A]">
              <Compass className="h-4 w-4 text-[#ff2d75]" aria-hidden="true" />
              Weekly Doubt Clinics Included
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {siteConfig.trainers.map((trainer) => (
              <article
                key={trainer.name}
                className="flex flex-col gap-5 rounded-3xl p-7 sm:flex-row sm:items-start"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff2d75] via-[#8b5cf6] to-[#2546F0] font-display text-lg font-bold text-white shadow-[0_10px_24px_-8px_rgba(139,92,246,0.55)]">
                  {trainer.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B1120]">
                    {trainer.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#8b5cf6]">{trainer.role}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-[#E9EEFF] px-3 py-1 font-semibold text-[#2546F0]">
                      {trainer.specialty}
                    </span>
                    <span className="font-medium text-[#475569]">{trainer.experience}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{trainer.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Closing Call-To-Action matching Home */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="glass-card relative grid gap-8 overflow-hidden rounded-[2rem] p-7 text-[#0F172A] shadow-[0_24px_70px_rgba(67,76,180,0.16)] sm:p-10 lg:grid-cols-12 lg:items-center lg:p-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8D3FF] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2546F0]">
              Campus Demo &amp; Counselling
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl">
              Want to visit the campus or{" "}
              <span className="accent-serif">attend a demo?</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
              Speak with our admissions team to explore upcoming batch timings and find the right
              track for your background—whether online live or in our Mohali classroom.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <EnquiryModal
                courses={courseOptions}
                triggerLabel="Book Free Counselling"
                triggerClassName="results-cta cursor-pointer"
              />
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
              >
                Explore All Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl p-6 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b5cf6]">
              Talk Directly
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#0B1120]">
              Connect with Admissions
            </h3>
            <p className="mt-1.5 text-sm text-[#475569]">{siteConfig.contact.timings}</p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
              >
                <PhoneCall className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
