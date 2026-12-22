"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activeSlide, setActiveSlide] = useState(0);
  const heroSlides = [
    ["Viralstan Academy • Online & Classroom", "Master Digital Skills", "Built for Real Careers.", "Practical, mentor-led training across Digital Marketing with AI, Creative & Web, Online Income, and Amazon Seller Tracks—designed for students, job seekers, working professionals, freelancers, and business owners."],
    ["Learn from Industry Mentors", "Turn Your Ideas", "Into Real Growth.", "Build practical skills through live projects, campaign labs, portfolio work, and guidance that connects learning with real business outcomes."],
    ["AI-Powered Learning Paths", "Create Faster.", "Grow Smarter.", "Learn the tools, systems, and creative workflows that modern marketers, creators, freelancers, and founders use every day."],
    ["Start Your Next Chapter", "Your Career", "Starts Here.", "Choose a focused track, learn by doing, and get the clarity to move confidently toward your next job, client, side income, or business goal."],
  ];

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 3000);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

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
      <section className="relative -mt-[5rem] overflow-hidden border-b border-[#D8E0FB] bg-[#F4F6FF] pt-[5rem]">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          preload="metadata"
        >
          <source src="/assests/ef202b3f6c70388677d8ca3a6ea6b01b.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#F4F6FF]/45 via-[#F4F6FF]/20 to-[#E9EEFF]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#2546F0]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#0EA5E9]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div key={activeSlide} className="gsap-hero-item hero-slide-in inline-flex items-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2546F0] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Viralstan Academy • Online &amp; Classroom
            </div>

            {/* Large two-line hero headline per PRD */}
            <h1 key={`hero-title-${activeSlide}`} className="gsap-hero-item hero-slide-in hero-slide-in-delay mt-6 max-w-4xl font-display text-[2.75rem] font-bold leading-[0.98] tracking-[-0.055em] text-[#0B1120] sm:text-6xl lg:text-[5.15rem] lg:leading-[0.94]">
              {heroSlides[activeSlide][1]}
              <span className="mt-2 block bg-gradient-to-r from-[#2546F0] via-[#4564ff] to-[#0EA5E9] bg-clip-text text-transparent drop-shadow-[0_8px_18px_rgba(37,70,240,0.16)]">{heroSlides[activeSlide][2]}</span>
            </h1>

            <p key={`hero-copy-${activeSlide}`} className="gsap-hero-item hero-slide-in hero-slide-in-delay mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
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
                className="group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/50 bg-gradient-to-br from-[#6f83ff]/90 via-[#2546F0]/95 to-[#1637d4]/95 px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(37,70,240,0.30),inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-2px_8px_rgba(8,25,130,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(37,70,240,0.38),inset_0_1px_0_rgba(255,255,255,0.85)]"
              >
                <span className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white/80" aria-hidden="true" />
                <span className="pointer-events-none absolute -left-8 top-0 h-full w-10 -skew-x-12 bg-white/25 blur-md transition-transform duration-700 group-hover:translate-x-48" aria-hidden="true" />
                Explore All {totalCoursesCount} Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/90 bg-white/60 px-7 py-4 text-sm font-semibold text-[#0F172A] shadow-[0_12px_28px_rgba(37,70,240,0.12),inset_0_1px_0_white,inset_0_-1px_0_rgba(148,163,184,0.18)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/80 hover:text-[#2546F0] hover:shadow-[0_16px_30px_rgba(37,70,240,0.18),inset_0_1px_0_white]"
              >
                <span className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white" aria-hidden="true" />
                <span className="pointer-events-none absolute -left-8 top-0 h-full w-10 -skew-x-12 bg-white/60 blur-md transition-transform duration-700 group-hover:translate-x-48" aria-hidden="true" />
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
            <div className="mt-7 flex items-center gap-2" aria-label="Hero slide navigation">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide[1]}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Show hero slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${activeSlide === index ? "w-8 bg-[#2546F0] shadow-[0_0_12px_rgba(37,70,240,0.45)]" : "w-2 bg-[#2546F0]/25 hover:bg-[#2546F0]/55"}`}
                />
              ))}
            </div>
          </div>

          {/* Right Academy Snapshot Card */}
          <div className="gsap-hero-item hidden lg:col-span-5 lg:block">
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
