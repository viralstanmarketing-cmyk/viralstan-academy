import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Quote } from "lucide-react";
import { studentResults } from "@/lib/students";

interface HomeResultsProps {
  totalCoursesCount: number;
  categoriesCount: number;
}

/**
 * "Real Results" band shown right after the hero.
 * Uses only data that exists in siteConfig (testimonials, course counts).
 */
export function HomeResults({ totalCoursesCount, categoriesCount }: HomeResultsProps) {
  return (
    <section className="results-section" aria-labelledby="results-heading">
      <span className="results-bigmark" aria-hidden="true">
        {totalCoursesCount}
      </span>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,28rem)_auto] lg:items-center lg:justify-center lg:gap-12 lg:px-8">
        <div>
          <h2
            id="results-heading"
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#0B1120] sm:text-5xl"
          >
            Real Results from our <span className="accent-serif">learners</span>
          </h2>

          <ul className="mt-8 space-y-3.5 text-sm text-[#475569] sm:text-base">
            {[
              `${totalCoursesCount}+ practical courses across ${categoriesCount} career tracks`,
              "Live projects and portfolio work in every batch",
              "Online live cohorts and Mohali classroom batches",
              "Weekly doubt clinics and assignment reviews",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff2d75]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <Link href="/courses" className="results-cta mt-9">
            Browse All Courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mx-auto grid w-full max-w-[19rem] grid-cols-2 gap-3 sm:max-w-[26rem] sm:gap-4 lg:w-[27rem] lg:max-w-none">
          {studentResults.map((st) => (
            <div key={st.id} className="flip-card" tabIndex={0} aria-label={`${st.name}, ${st.role}`}>
              <div className="flip-inner">
                {/* Front: photo + name */}
                <div className="flip-face flip-front">
                  <Image
                    src={st.photo}
                    alt={st.name}
                    fill
                    sizes="(min-width: 1024px) 24vw, 46vw"
                    className="object-cover"
                    style={{ objectPosition: st.focus ?? "50% 30%" }}
                  />
                  <div className="flip-shade" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="flex items-center gap-2 font-display text-sm font-bold leading-tight text-white sm:text-base">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.95)]" aria-hidden="true" />
                      {st.name}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-[0.7rem] font-medium text-white/80 sm:text-xs">{st.role}</p>
                    <span className="flip-hint">Hover to know more</span>
                  </div>
                </div>

                {/* Back: content */}
                <div className="flip-face flip-back">
                  <Quote className="h-5 w-5 text-white/40" aria-hidden="true" />
                  <p className="mt-2 text-xs leading-relaxed text-white sm:text-[0.8rem]">{st.note}</p>
                  <div className="mt-auto border-t border-white/25 pt-3">
                    <p className="font-display text-sm font-bold text-white sm:text-base">{st.name}</p>
                    <p className="mt-0.5 text-[0.7rem] text-white/80 sm:text-xs">{st.role}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[0.65rem]">
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-semibold text-white backdrop-blur-sm">
                        {st.course}
                      </span>
                      {st.city && (
                        <span className="inline-flex items-center gap-1 text-white/80">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {st.city}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
