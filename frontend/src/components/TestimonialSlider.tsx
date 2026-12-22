"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { TestimonialItem } from "@/lib/site-config";

interface TestimonialSliderProps {
  items: TestimonialItem[];
}

/**
 * Interactive testimonial slider animated with Framer Motion (`motion/react`).
 */
export function TestimonialSlider({ items }: TestimonialSliderProps) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const current = items[index];

  function prev() {
    setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  }

  function next() {
    setIndex((i) => (i === items.length - 1 ? 0 : i + 1));
  }

  return (
    <div className="relative rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2546F0]">
          <Quote className="h-4 w-4" aria-hidden="true" />
          Student Feedback
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E0FB] bg-[#F4F6FF] text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E0FB] bg-[#F4F6FF] text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-6 min-h-[150px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <blockquote className="font-display text-xl font-medium leading-relaxed text-[#0F172A] sm:text-2xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9EEFF] pt-5">
              <div>
                <p className="font-display text-base font-bold text-[#0F172A]">{current.name}</p>
                <p className="text-sm text-[#475569]">
                  {current.role} &bull; {current.city}
                </p>
              </div>
              <span className="rounded-full bg-[#E9EEFF] px-3.5 py-1.5 text-xs font-semibold text-[#2546F0]">
                {current.course}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show testimonial from ${item.name}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-[#2546F0]" : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
