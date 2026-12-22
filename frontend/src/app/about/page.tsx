import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, CheckCircle2, Compass, Laptop, Users } from "lucide-react";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us & Trainers",
  description:
    "Learn about Viralstan Academy's practical teaching approach, small cohort mentorship, and experienced digital marketing, creative, and e-commerce trainers.",
  alternates: {
    canonical: "/about",
  },
};

const approachPillars = [
  {
    icon: Laptop,
    title: "Live Tools Over Slide Decks",
    description:
      "Every module moves quickly from core principles into live ad managers, analytics dashboards, WordPress/Shopify builds, and Amazon Seller Central workflows.",
  },
  {
    icon: Compass,
    title: "AI Integrated Responsibly",
    description:
      "Students learn where AI speeds up research, ideation, and creative workflows—and where human strategy, brand voice, and data QA remain essential.",
  },
  {
    icon: Users,
    title: "Small Cohort Mentorship",
    description:
      "Batches stay focused so trainers can review assignments, audit student campaigns, and answer doubts personally in both online and classroom sessions.",
  },
  {
    icon: BookOpen,
    title: "Portfolio-Backed Outcomes",
    description:
      "Whether preparing for a job interview, freelance client pitch, or business launch, every learner builds real deliverables they can walk through confidently.",
  },
];

export default function AboutPage() {
  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Academy Story */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              Our Story
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              Practical digital training built around how teams actually work.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-lg">
              Viralstan Academy was created to close the gap between generic classroom theory and
              the real workflows expected by digital marketing agencies, e-commerce brands, and
              freelance clients.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Guided by the same quality standards as{" "}
              <a
                href={siteConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2546F0] hover:underline"
              >
                viralstan.com
              </a>
              , our curriculum focuses strictly on current tools, measurable campaign thinking, and
              clear communication—accessible to students, job seekers, working professionals,
              freelancers, and business owners.
            </p>
          </div>

          <div className="rounded-3xl border border-[#D8E0FB] bg-white p-7 shadow-xs lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2546F0]">
              Who We Train
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#334155]">
              {[
                "College students & fresh graduates seeking job-ready skills",
                "Job seekers & career switchers moving into growth & creative roles",
                "Working professionals upgrading with AI marketing workflows",
                "Freelancers building repeatable service packages",
                "Business owners & Amazon sellers scaling their own brands",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-[#E9EEFF] pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                Batch Formats
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                {siteConfig.contact.teachingModes}
              </p>
            </div>
          </div>
        </section>

        {/* Teaching Approach */}
        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              Teaching Approach
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              How every module is taught
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approachPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xs"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Trainers */}
        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
              Mentors &amp; Trainers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Learn from hands-on practitioners
            </h2>
            <p className="mt-3 text-sm text-[#475569]">
              Trainer profiles below are configured in our academy directory and ready to be
              updated with final faculty bios before launch.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {siteConfig.trainers.map((trainer) => (
              <article
                key={trainer.name}
                className="flex flex-col gap-4 rounded-3xl border border-[#D8E0FB] bg-white p-7 shadow-xs sm:flex-row sm:items-start"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#2546F0] font-display text-lg font-bold text-white">
                  {trainer.initials}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">{trainer.name}</h3>
                  <p className="text-sm font-semibold text-[#2546F0]">{trainer.role}</p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">
                    {trainer.specialty} &bull; {trainer.experience}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{trainer.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-20 rounded-3xl border border-[#D8E0FB] bg-white p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Want to visit the campus or attend a demo session?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
            Speak with our admissions team to explore upcoming batch timings and find the right
            track for your background.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[#2546F0] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1A35C9]"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#2546F0]"
            >
              Book Free Counselling
            </Link>
          </div>
        </section>
      </div>
    </PageMotionWrapper>
  );
}
