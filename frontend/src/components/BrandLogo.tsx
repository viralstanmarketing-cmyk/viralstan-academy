import Link from "next/link";

interface BrandLogoProps {
  inverted?: boolean;
  href?: string;
}

/**
 * Brand wordmark & emblem for Viralstan Academy.
 * Replace the inline SVG mark with the exact viralstan.com logo SVG when synced.
 */
export function BrandLogo({ inverted = false, href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 group focus-visible:rounded-lg"
      aria-label="Viralstan Academy Home"
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:-translate-y-0.5 ${
          inverted
            ? "border-white/20 bg-white/10 text-white"
            : "border-[#2546F0]/15 bg-[#2546F0] text-white shadow-sm shadow-[#2546F0]/25"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 5L11.2 19H12.8L20 5H16.6L12 14.3L7.4 5H4Z"
            fill="currentColor"
          />
          <circle cx="18.5" cy="17.5" r="2.2" fill="#38BDF8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            inverted ? "text-white" : "text-[#0F172A]"
          }`}
        >
          viralstan<span className={inverted ? "text-[#38BDF8]" : "text-[#2546F0]"}>.</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
            inverted ? "text-slate-300" : "text-[#475569]"
          }`}
        >
          Academy
        </span>
      </span>
    </Link>
  );
}
