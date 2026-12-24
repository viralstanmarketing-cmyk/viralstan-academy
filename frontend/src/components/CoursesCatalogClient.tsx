"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Clock, Laptop, MapPin, Search, X } from "lucide-react";
import type { CategoryRecord, CourseRecord } from "@/lib/api-types";

interface CoursesCatalogClientProps {
  categories: CategoryRecord[];
  courses: CourseRecord[];
  initialCategory?: string;
  initialQuery?: string;
}

const MODE_LABELS: Record<CourseRecord["mode"], string> = {
  ONLINE: "Online Live",
  CLASSROOM: "Classroom",
  HYBRID: "Online + Classroom",
};

export function CoursesCatalogClient({
  categories,
  courses,
  initialCategory = "all",
  initialQuery = "",
}: CoursesCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "all");
  const [query, setQuery] = useState(initialQuery || "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const catMatch = selectedCategory === "all" || course.categorySlug === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortSummary.toLowerCase().includes(q) ||
        course.categoryName.toLowerCase().includes(q)
      );
    });
  }, [courses, selectedCategory, query]);

  return (
    <div className="space-y-10">
      {/* Search + Category Filter Bar */}
      <div className="-mt-20 relative z-10 rounded-3xl border border-[#D8E0FB] bg-white/95 p-5 shadow-[0_20px_60px_-24px_rgba(37,70,240,0.35)] backdrop-blur sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
              aria-hidden="true"
            />
            <label htmlFor="course-search-input" className="sr-only">
              Search courses
            </label>
            <input
              id="course-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by skill, tool, or track (e.g. SEO, Meta Ads, Amazon PPC, Shopify)..."
              className="w-full rounded-full border border-[#D8E0FB] bg-[#F4F6FF]/70 py-3 pl-11 pr-10 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2546F0]/10"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="shrink-0 rounded-full bg-[#F4F6FF] px-4 py-2 text-sm font-medium text-[#475569]">
            Showing <span className="font-bold text-[#0F172A]">{filtered.length}</span> of{" "}
            {courses.length} courses
          </p>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter courses by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-[#2546F0] to-[#7c3aed] text-white shadow-md shadow-[#2546F0]/25"
                : "border border-[#D8E0FB] bg-[#F4F6FF] text-[#334155] hover:border-[#2546F0]/40 hover:text-[#0F172A]"
            }`}
          >
            All Courses ({courses.length})
          </button>

          {categories.map((cat) => {
            const count = courses.filter((c) => c.categorySlug === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-[#2546F0] to-[#7c3aed] text-white shadow-md shadow-[#2546F0]/25"
                    : "border border-[#D8E0FB] bg-[#F4F6FF] text-[#334155] hover:border-[#2546F0]/40 hover:text-[#0F172A]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Course Grid animated with Framer Motion */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#D8E0FB] bg-white p-12 text-center">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">
            No matching courses found
          </h2>
          <p className="mt-2 text-sm text-[#475569]">
            Try clearing your search or switching to another category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="mt-5 rounded-full bg-[#2546F0] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((course) => (
              <motion.article
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D8E0FB] bg-white shadow-xs transition hover:-translate-y-1 hover:border-[#2546F0]/40 hover:shadow-[0_18px_40px_-18px_rgba(37,70,240,0.35)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#2546F0] via-[#7c3aed] to-[#ff2d75] opacity-0 transition-opacity group-hover:opacity-100"
                />
                <div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#E9EEFF] bg-gradient-to-br from-[#EEF2FF] via-[#F4F6FF] to-[#FDF2F8]"
                  >
                    {course.imageUrl ? (
                      <Image
                        src={course.imageUrl}
                        alt={course.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#2546F0]/60">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 shadow-xs">
                          <BookOpen className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                          {course.categoryName}
                        </span>
                      </div>
                    )}
                  </Link>

                  <div className="p-6 pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                        {course.categoryName}
                      </span>
                      {course.badge && (
                        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                      <Link href={`/courses/${course.slug}`} className="hover:text-[#2546F0]">
                        {course.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {course.shortSummary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E9EEFF] px-6 py-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#475569]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {course.mode === "ONLINE" ? (
                        <Laptop className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                      )}
                      {MODE_LABELS[course.mode]}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-[#0F172A]">{course.fee}</span>
                    <Link
                      href={`/courses/${course.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EEFF] px-4 py-2 text-sm font-semibold text-[#2546F0] transition hover:bg-[#2546F0] hover:text-white"
                    >
                      View Syllabus
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
