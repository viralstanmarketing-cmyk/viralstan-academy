"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, BadgeCheck, GraduationCap, X } from "lucide-react";
import { CallbackForm } from "@/components/CallbackForm";
import type { CourseOption } from "@/components/EnquiryForm";

interface EnquiryModalProps {
  courses: CourseOption[];
  triggerLabel?: string;
  triggerClassName?: string;
}

export function EnquiryModal({
  courses,
  triggerLabel = "Book counselling",
  triggerClassName = "",
}: EnquiryModalProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !e.defaultPrevented && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={triggerClassName} aria-haspopup="dialog">
        {triggerLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[#0B1120]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="counselling-title"
              className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-t-[1.75rem] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:rounded-[1.75rem]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#ff2d75] via-[#8b5cf6] to-[#2546F0] px-6 py-6 text-white sm:px-8">
                <GraduationCap className="pointer-events-none absolute -bottom-6 -right-4 h-32 w-32 opacity-15" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
                >
                  <X className="h-5 w-5" />
                </button>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Viralstan Academy</p>
                <h2 id="counselling-title" className="mt-1.5 pr-10 font-display text-2xl font-bold sm:text-3xl">
                  Book your free counselling
                </h2>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/90">
                  {["Match the right track to your goal", "Online live + Mohali classroom", "Syllabus & fee details"].map((t) => (
                    <li key={t} className="inline-flex items-center gap-1.5">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8">
                <CallbackForm courses={courses} sourcePage="/#counselling-popup" />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
