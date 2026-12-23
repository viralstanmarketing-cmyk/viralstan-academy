"use client";

import { usePathname } from "next/navigation";
import { PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function FloatingCallButton() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-4 sm:bottom-7 sm:right-7">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Viralstan Academy"
        className="group relative flex h-16 w-16 items-center justify-center sm:h-[4.5rem] sm:w-[4.5rem]"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/60 [animation-duration:1.8s]" aria-hidden="true" />
        <span className="absolute -inset-1.5 animate-pulse rounded-full border-2 border-[#25D366]/50" aria-hidden="true" />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#3be37c] to-[#128C4A] text-white shadow-[0_12px_28px_-6px_rgba(18,140,74,0.7)] ring-2 ring-white/70 transition group-hover:scale-110">
          <WhatsAppIcon className="h-8 w-8 sm:h-9 sm:w-9" />
        </span>
      </a>

      <a
        href={siteConfig.contact.phoneHref}
        aria-label={`Call Viralstan Academy at ${siteConfig.contact.phoneDisplay}`}
        className="group relative flex h-16 w-16 items-center justify-center sm:h-[4.5rem] sm:w-[4.5rem]"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#2546F0]/55 [animation-delay:0.9s] [animation-duration:1.8s]" aria-hidden="true" />
        <span className="absolute -inset-1.5 animate-pulse rounded-full border-2 border-[#2546F0]/50 [animation-delay:0.9s]" aria-hidden="true" />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#5b78ff] to-[#1935c9] text-white shadow-[0_12px_28px_-6px_rgba(37,70,240,0.75)] ring-2 ring-white/70 transition group-hover:scale-110">
          <PhoneCall className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
