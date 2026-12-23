"use client";

import { motion } from "motion/react";
import { BookOpen, Laptop, Sparkles, Users } from "lucide-react";

const methodologyCards = [
  {
    icon: Laptop,
    title: "Live Platform Labs",
    description:
      "Work inside real ad managers, analytics, WordPress, Shopify, and Seller Central from week one.",
    iconTone:
      "bg-[#2546F0]/[0.08] text-[#2546F0] ring-[#2546F0]/15 group-hover:bg-[#2546F0] group-hover:text-white group-hover:ring-[#2546F0]/30 group-hover:shadow-[0_10px_22px_-6px_rgba(37,70,240,0.5)]",
    cardHover:
      "hover:border-[#2546F0]/35 hover:shadow-[0_22px_44px_-18px_rgba(37,70,240,0.28)]",
    topBar: "from-[#2546F0] via-[#38BDF8] to-[#2546F0]",
    spotlight: "rgba(37, 70, 240, 0.10)",
    titleHover: "group-hover:text-[#2546F0]",
  },
  {
    icon: Sparkles,
    title: "Practical AI Workflows",
    description:
      "Accelerate research, creatives, and copy with AI while keeping human strategy and QA sharp.",
    iconTone:
      "bg-[#7C3AED]/[0.08] text-[#7C3AED] ring-[#7C3AED]/15 group-hover:bg-[#7C3AED] group-hover:text-white group-hover:ring-[#7C3AED]/30 group-hover:shadow-[0_10px_22px_-6px_rgba(124,58,237,0.5)]",
    cardHover:
      "hover:border-[#7C3AED]/35 hover:shadow-[0_22px_44px_-18px_rgba(124,58,237,0.28)]",
    topBar: "from-[#ff2d75] via-[#8b5cf6] to-[#7C3AED]",
    spotlight: "rgba(124, 58, 237, 0.10)",
    titleHover: "group-hover:text-[#7C3AED]",
  },
  {
    icon: Users,
    title: "Small Cohort Mentorship",
    description:
      "Get personal assignment reviews, campaign audits, and live doubt clinics in focused batches.",
    iconTone:
      "bg-[#0D9488]/[0.08] text-[#0D9488] ring-[#0D9488]/15 group-hover:bg-[#0D9488] group-hover:text-white group-hover:ring-[#0D9488]/30 group-hover:shadow-[0_10px_22px_-6px_rgba(13,148,136,0.5)]",
    cardHover:
      "hover:border-[#0D9488]/35 hover:shadow-[0_22px_44px_-18px_rgba(13,148,136,0.25)]",
    topBar: "from-[#0D9488] via-[#22D3EE] to-[#0D9488]",
    spotlight: "rgba(13, 148, 136, 0.10)",
    titleHover: "group-hover:text-[#0D9488]",
  },
  {
    icon: BookOpen,
    title: "Portfolio-Ready Output",
    description:
      "Graduate with real audits, ad blueprints, and storefronts built for interviews or client pitches.",
    iconTone:
      "bg-[#D97706]/[0.08] text-[#D97706] ring-[#D97706]/15 group-hover:bg-[#D97706] group-hover:text-white group-hover:ring-[#D97706]/30 group-hover:shadow-[0_10px_22px_-6px_rgba(217,119,6,0.5)]",
    cardHover:
      "hover:border-[#D97706]/35 hover:shadow-[0_22px_44px_-18px_rgba(217,119,6,0.25)]",
    topBar: "from-[#F59E0B] via-[#ff2d75] to-[#D97706]",
    spotlight: "rgba(217, 119, 6, 0.10)",
    titleHover: "group-hover:text-[#B45309]",
  },
] as const;

export function TeachingApproachGrid() {
  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--card-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--card-my", `${e.clientY - rect.top}px`);
  }

  return (
    <div className="mx-auto mt-9 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
      {methodologyCards.map(
        (
          {
            icon: Icon,
            title,
            description,
            iconTone,
            cardHover,
            topBar,
            spotlight,
            titleHover,
          },
          idx,
        ) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            onPointerMove={handlePointerMove}
            className={`group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-20px_rgba(15,23,42,0.12)] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${cardHover}`}
          >
            {/* Top accent hairline that illuminates on hover */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${topBar}`}
            />

            {/* Subtle cursor-following radial spotlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
              style={{
                background: `radial-gradient(240px circle at var(--card-mx, 50%) var(--card-my, 50%), ${spotlight}, transparent 72%)`,
              }}
            />

            <span
              className={`relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:group-hover:scale-100 ${iconTone}`}
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>

            <div className="relative z-10 min-w-0">
              <h3
                className={`font-display text-lg font-bold leading-snug tracking-tight text-[#0F172A] transition-colors duration-200 ${titleHover}`}
              >
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {description}
              </p>
            </div>
          </motion.div>
        ),
      )}
    </div>
  );
}
