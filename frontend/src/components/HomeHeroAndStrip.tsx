"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, Layers, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

interface HomeHeroAndStripProps {
  totalCoursesCount: number;
  categoriesCount: number;
}

/**
 * Hero timeline + scrolling highlights strip powered exclusively by GSAP.
 * Never mixes Framer Motion on these elements to obey PRD animation rules.
 */
export function HomeHeroAndStrip({
  totalCoursesCount,
  categoriesCount,
}: HomeHeroAndStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !containerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".gsap-hero-item", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to(".gsap-marquee-track", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const stripItems = [...siteConfig.highlightsStrip, ...siteConfig.highlightsStrip];

  return (
    <div ref={containerRef}>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#D8E0FB] bg-[#F4F6FF]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#2546F0]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#0EA5E9]/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="gsap-hero-item inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2546F0] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Viralstan Academy • Online &amp; Classroom
            </div>

            {/* Large two-line hero headline per PRD */}
            <h1 className="gsap-hero-item mt-6 font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Master Digital Skills
              <span className="block text-[#2546F0]">Built for Real Careers.</span>
            </h1>

            <p className="gsap-hero-item mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Practical, mentor-led training across{" "}
              <strong className="font-semibold text-[#0F172A]">
                Digital Marketing with AI, Creative &amp; Web, Online Income, and Amazon Seller
                Tracks
              </strong>
              —designed for students, job seekers, working professionals, freelancers, and business
              owners.
            </p>

            {/* One primary and one secondary button per PRD */}
            <div className="gsap-hero-item mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2546F0] px-7 py-4 text-sm font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:bg-[#1A35C9]"
              >
                Explore All {totalCoursesCount} Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-7 py-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0]/40 hover:text-[#2546F0]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Academy Snapshot Card */}
          <div className="gsap-hero-item lg:col-span-5">
            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xl shadow-[#2546F0]/5 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E9EEFF] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2546F0]">
                    Practical Curriculum
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#0F172A]">
                    What Every Batch Includes
                  </h2>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <ul className="mt-5 space-y-3.5 text-sm text-[#334155]">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0F172A]">{categoriesCount} focused tracks</strong>{" "}
                    spanning flagship programs, paid ads, SEO, AI creative &amp; Amazon.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0F172A]">Live execution labs</strong> inside real
                    dashboards, storefronts, and campaign planners.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0F172A]">Flexible modes:</strong> Online live
                    cohorts and Mohali classroom batches.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-[#0F172A]">Portfolio &amp; career guidance</strong>{" "}
                    tailored for jobs, freelancing, and business owners.
                  </span>
                </li>
              </ul>

              <div className="mt-6 rounded-2xl bg-[#F4F6FF] p-4">
                <p className="text-xs font-medium text-[#475569]">
                  Not sure which program fits your goal?
                </p>
                <Link
                  href="/contact#enquiry-form"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2546F0] hover:underline"
                >
                  Request a free counselling call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Highlights Strip below Hero */}
      <section
        aria-label="Academy key highlights"
        className="overflow-hidden border-b border-[#1E293B] bg-[#0B1120] py-3.5 text-white"
      >
        <div className="gsap-marquee-track flex w-max items-center gap-8 whitespace-nowrap will-change-transform">
          {stripItems.map((fact, idx) => (
            <div key={`${fact}-${idx}`} className="flex items-center gap-8 text-sm font-medium">
              <span className="text-slate-100">{fact}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
