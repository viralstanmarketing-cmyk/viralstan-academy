"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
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
    ["Viralstan Academy • Online & Classroom", "Learn Skills.", "Build Careers.", "Practical, mentor-led training across Digital Marketing with AI, Creative & Web, Online Income, and Amazon Seller Tracks—designed for students, job seekers, working professionals, freelancers, and business owners."],
    ["Learn from Industry Mentors", "Turn Ideas", "Into Growth.", "Build practical skills through live projects, campaign labs, portfolio work, and guidance that connects learning with real business outcomes."],
    ["AI-Powered Learning Paths", "Create Faster.", "Grow Smarter.", "Learn the tools, systems, and creative workflows that modern marketers, creators, freelancers, and founders use every day."],
    ["Start Your Next Chapter", "Your Career", "Starts Here.", "Choose a focused track, learn by doing, and get the clarity to move confidently toward your next job, client, side income, or business goal."],
  ];

  const [typedCount, setTypedCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const fullLine = `${heroSlides[activeSlide][1]} ${heroSlides[activeSlide][2]}`;

  // Typewriter: type -> hold -> delete -> next slide
  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(() => setActiveSlide((c) => (c + 1) % heroSlides.length), 4500);
      return () => window.clearTimeout(t);
    }
    let delay: number;
    let next: () => void;
    if (!deleting && typedCount < fullLine.length) {
      delay = 75;
      next = () => setTypedCount((c) => c + 1);
    } else if (!deleting) {
      delay = 2400;
      next = () => setDeleting(true);
    } else if (typedCount > 0) {
      delay = 32;
      next = () => setTypedCount((c) => c - 1);
    } else {
      delay = 350;
      next = () => {
        setDeleting(false);
        setActiveSlide((c) => (c + 1) % heroSlides.length);
      };
    }
    const t = window.setTimeout(next, delay);
    return () => window.clearTimeout(t);
  }, [typedCount, deleting, fullLine, reducedMotion, heroSlides.length]);

  const goToSlide = (index: number) => {
    setDeleting(false);
    setTypedCount(0);
    setActiveSlide(index);
  };

  const shownCount = reducedMotion ? fullLine.length : typedCount;
  const line1Len = heroSlides[activeSlide][1].length;
  const typedLine1 = fullLine.slice(0, Math.min(shownCount, line1Len));
  const typedLine2 = shownCount > line1Len + 1 ? fullLine.slice(line1Len + 1, shownCount) : "";
  const caret = <span className="type-caret" aria-hidden="true" />;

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

    // Failsafe: never leave hero content hidden if the intro tween stalls.
    const failsafe = window.setTimeout(() => {
      gsap.set(".gsap-hero-item", { opacity: 1, y: 0, clearProps: "transform,opacity" });
    }, 2200);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, []);

  const stripItems = [...siteConfig.highlightsStrip, ...siteConfig.highlightsStrip];

  return (
    <div
      ref={containerRef}
      className="relative -mt-[5rem] flex min-h-[100svh] flex-col bg-[#0b0b1a]"
    >
      {/* Hero Section: full-bleed video, vertically centered headline */}
      <section className="relative flex flex-1 flex-col justify-center overflow-hidden pt-[5.25rem]">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          preload="metadata"
        >
          <source src="/assests/ef202b3f6c70388677d8ca3a6ea6b01b.mp4" type="video/mp4" />
        </video>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0b1a]/70 via-[#0b0b1a]/45 to-[#0b0b1a]/90" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#ff2d75]/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-[#8b5cf6]/25 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-5 text-center sm:px-6 sm:py-6 lg:py-[clamp(0.5rem,2vh,1.75rem)]">
          <div key={activeSlide} className="gsap-hero-item hero-slide-in inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#ff7aa8]" aria-hidden="true" />
            {heroSlides[activeSlide][0]}
          </div>

          <h1
            aria-label={fullLine}
            className="gsap-hero-item mt-[clamp(0.6rem,2.2vh,1.5rem)] font-display text-[2.6rem] font-bold leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl lg:whitespace-nowrap lg:text-[clamp(2.2rem,min(5.6vw,9.5vh),4.75rem)]"
          >
            <span className="relative block">
              {/* invisible copy reserves the final size so nothing jumps while typing */}
              <span className="invisible" aria-hidden="true">
                {heroSlides[activeSlide][1]} <span className="accent-serif">{heroSlides[activeSlide][2]}</span>
              </span>
              <span className="absolute inset-0" aria-hidden="true">
                {typedLine1}
                {shownCount > line1Len && " "}
                {typedLine2 ? (
                  <span className="accent-serif relative inline-block text-white">
                    {typedLine2}
                    {caret}
                  </span>
                ) : (
                  caret
                )}
              </span>
            </span>
          </h1>

          <p className="gsap-hero-item mx-auto mt-[clamp(0.6rem,2.2vh,1.5rem)] max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg lg:text-[clamp(0.85rem,2.1vh,1.125rem)]">
            Practical, mentor-led training across{" "}
            <strong className="font-semibold text-white">
              Digital Marketing with AI, Creative &amp; Web, Online Income, and Amazon Seller Tracks
            </strong>{" "}
            for students, job seekers, professionals, freelancers and business owners.
          </p>

          <ul className="gsap-hero-item mx-auto mt-[clamp(0.6rem,2.4vh,1.75rem)] flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-1.5 text-sm font-semibold text-white lg:text-[clamp(0.75rem,1.8vh,0.875rem)]">
            {[
              `${categoriesCount} focused career tracks`,
              "Live projects & labs",
              "Online + Mohali classroom",
              "Portfolio & career guidance",
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#ff5c93]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="gsap-hero-item mt-[clamp(0.9rem,3.2vh,2.25rem)] flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/courses" className="hero-cta-primary">
              Explore All {totalCoursesCount} Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hero-cta-secondary">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="hero-dots mt-[clamp(0.75rem,2.6vh,2rem)] flex items-center justify-center gap-2" aria-label="Hero slide navigation">
            {heroSlides.map((slide, index) => (
              <button
                key={slide[1]}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Show hero slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${activeSlide === index ? "w-8 bg-gradient-to-r from-[#ff2d75] to-[#8b5cf6]" : "w-2 bg-white/35 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Highlights Strip inside Hero viewport */}
      <section
        aria-label="Academy key highlights"
        className="shrink-0 overflow-hidden lg-strip py-3.5 text-white"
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
