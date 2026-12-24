"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getWhatsAppUrl } from "@/lib/site-config";

/** Full-bleed dark aurora hero for /courses, matching the About and Home heroes. */
export function CoursesHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-courses-item", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, containerRef);

    const failsafe = window.setTimeout(() => {
      gsap.set(".gsap-courses-item", { opacity: 1, y: 0, clearProps: "transform,opacity" });
    }, 2200);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef}>
      <section className="relative -mt-[5rem] flex min-h-[64svh] flex-col justify-center overflow-hidden bg-[#0b0b1a] pb-14 pt-[8.5rem] sm:pb-16 sm:pt-[9.5rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_32rem_at_50%_10%,rgba(139,92,246,0.22),transparent_65%),linear-gradient(180deg,rgba(11,11,26,0.65)_0%,#0b0b1a_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#ff2d75]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
          <div className="gsap-courses-item inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#ff7aa8]" aria-hidden="true" />
            Course Catalog &bull; Online &amp; Mohali
          </div>

          <h1 className="gsap-courses-item mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]">
            Explore all career &amp;{" "}
            <span className="accent-serif text-white">skill courses.</span>
          </h1>

          <p className="gsap-courses-item mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Filter by track or search any tool or topic—from flagship{" "}
            <strong className="font-semibold text-white">Digital Marketing with AI</strong> to
            focused Google Ads, Meta Ads, Shopify, Freelancing, and Amazon Seller modules.
          </p>

          <div className="gsap-courses-item mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#catalog" className="hero-cta-primary">
              Browse Courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-secondary"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>

          <ul className="gsap-courses-item mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white">
            {["Online live + Mohali classroom", "Hands-on projects", "Small cohort feedback"].map(
              (item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#ff5c93]" aria-hidden="true" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}
