import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  inverted?: boolean;
  href?: string;
  large?: boolean;
}

/**
 * Brand wordmark & emblem for Viralstan Academy.
 * Shared logo asset used across the public site and admin screens.
 */
export function BrandLogo({ inverted = false, href = "/", large = false }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 group focus-visible:rounded-lg"
      aria-label="Viralstan Academy Home"
    >
      <span className={`relative block ${large ? "h-14 w-52" : "h-11 w-40"} overflow-hidden rounded-xl transition-transform duration-200 group-hover:-translate-y-0.5 ${inverted ? "bg-white/95 px-2 shadow-sm" : ""}`}>
        <Image
          src="/assests/academy-logo.png"
          alt="Viralstan Academy"
          fill
          sizes={large ? "208px" : "160px"}
          className="object-contain"
          priority
        />
      </span>
    </Link>
  );
}
