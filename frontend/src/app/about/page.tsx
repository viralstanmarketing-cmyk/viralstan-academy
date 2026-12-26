import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BookOpen,
  Layers,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { AboutHeroAndStrip } from "@/components/AboutHeroAndStrip";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { aboutFaqs } from "@/lib/seo-content";
import { pageSocial, personSchemas, webPageSchema } from "@/lib/seo";
import { EnquiryModal } from "@/components/EnquiryModal";
import { HomeEffects } from "@/components/HomeEffects";
import { TeachingApproachGrid } from "@/components/TeachingApproachGrid";
import { getPublicCategories, getPublicCourses } from "@/lib/api-client";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us & Trainers",
  description:
    "Learn about Viralstan Academy's practical teaching approach, small cohort mentorship, and experienced digital marketing, creative, and e-commerce trainers.",
  alternates: {
    canonical: "/about",
  },
  ...pageSocial({
    title: "About Us & Trainers | Viralstan Academy",
    description:
      "Learn about Viralstan Academy's practical teaching approach, small cohort mentorship, and experienced digital marketing, creative, and e-commerce trainers.",
    path: "/about",
  }),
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
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            path: "/about",
            name: "About Viralstan Academy",
            description:
              "Practical digital marketing, AI creative, and e-commerce training in Mohali and online.",
          }),
          ...personSchemas(),
        ]}
      />
      <Breadcrumbs visible={false} crumbs={[{ name: "About", path: "/about" }]} />
      <HomeEffects />

      {/* Full-bleed Hero + Gradient Marquee Strip */}
      <AboutHeroAndStrip
        totalCoursesCount={allCourses.length}
        categoriesCount={categories.length}
      />

      {/* Stats band */}
      <section aria-label="Academy at a glance" className="!pt-0 !pb-0 -mt-10 sm:-mt-14">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { icon: BookOpen, value: allCourses.length > 0 ? `${allCourses.length}` : "Practical", label: "Career courses", tone: "text-[#2546F0] bg-[#2546F0]/10" },
              { icon: Layers, value: categories.length > 0 ? `${categories.length}` : "Focused", label: "Learning tracks", tone: "text-[#8b5cf6] bg-[#8b5cf6]/10" },
              { icon: MapPin, value: "Online + Mohali", label: "Live & classroom batches", tone: "text-[#ff2d75] bg-[#ff2d75]/10" },
              { icon: Compass, value: "Weekly", label: "Doubt clinics included", tone: "text-[#0D9488] bg-[#0D9488]/10" },
            ].map(({ icon: Icon, value, label, tone }) => (
              <div key={label} className="rounded-3xl p-5 text-center sm:p-6">
                <span className={`mx-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B1120] sm:text-2xl">{value}</p>
                <p className="mt-0.5 text-xs font-medium text-[#475569] sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
                <ul className="mt-4 divide-y divide-[#E2E8F0]/70 text-sm text-[#334155] [&>li]:py-3 [&>li:first-child]:pt-0 [&>li:last-child]:pb-0">
                  {learnerProfiles.map((item) => (
                    <li key={item} className="flex items-start gap-3 font-medium">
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
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex justify-center">
              <Eyebrow>Mentors &amp; Trainers</Eyebrow>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl">
              Learn from hands-on <span className="accent-serif">practitioners.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
              Our mentors run real campaigns, audits, and storefronts—so every session is built on
              what works today, not on outdated slides.
            </p>
            <div className="glass-pill mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[#0F172A]">
              <Compass className="h-4 w-4 text-[#ff2d75]" aria-hidden="true" />
              Weekly Doubt Clinics Included
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.trainers.map((trainer, i) => {
              const ringColors = [
                "ring-[#2546F0] from-[#2546F0] to-[#7c3aed]",
                "ring-[#8b5cf6] from-[#8b5cf6] to-[#ff2d75]",
                "ring-[#0ea5e9] from-[#2546F0] to-[#22d3ee]",
                "ring-[#ff2d75] from-[#ff2d75] to-[#8b5cf6]",
              ][i % 4];
              const skills = trainer.specialty
                .split(/,|&/)
                .map((t) => t.trim())
                .filter(Boolean);
              return (
                <article
                  key={trainer.name}
                  className="flex h-full flex-col items-center rounded-2xl border border-[#E2E8F0] !bg-white px-6 py-7 text-center shadow-[0_12px_30px_-14px_rgba(15,23,42,0.12)] transition duration-200 hover:border-[#2546F0]/35 hover:shadow-[0_18px_38px_-14px_rgba(37,70,240,0.2)]"
                >
                  <div
                    className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${ringColors} p-1 ring-2 ring-offset-2 ring-offset-white`}
                  >
                    {trainer.photo ? (
                      <Image
                        src={trainer.photo}
                        alt={trainer.name}
                        fill
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0b0b1a]/15 font-display text-2xl font-bold tracking-tight text-white">
                        {trainer.initials}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#2546F0]">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold italic leading-snug text-[#1E293B]">
                    {trainer.role}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                    {trainer.bio}
                  </p>

                  <div className="mt-5 w-full border-t border-[#EEF2F7] pt-4">
                    <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#334155]">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#ff2d75]" aria-hidden="true" />
                      <span>{trainer.experience}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#F4F6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2546F0]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection
        id="about-faq"
        eyebrow="About FAQ"
        title={<>Common questions about <span className="accent-serif">the academy.</span></>}
        items={aboutFaqs}
      />

      {/* Section 5: Closing Call-To-Action matching Home */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0b0b1a] p-7 text-center text-white shadow-[0_24px_70px_rgba(67,76,180,0.3)] sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#ff2d75]/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-10 h-72 w-72 rounded-full bg-[#22d3ee]/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              Campus Demo &amp; Counselling
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Want to visit the campus or{" "}
              <span className="accent-serif text-white">attend a demo?</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Speak with our admissions team to explore upcoming batch timings and find the right
              track for your background—whether online live or in our Mohali classroom.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <EnquiryModal
                courses={courseOptions}
                triggerLabel="Book Free Counselling"
                triggerClassName="hero-cta-primary cursor-pointer"
              />
              <Link
                href="/courses"
                className="hero-cta-secondary"
              >
                Explore All Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
