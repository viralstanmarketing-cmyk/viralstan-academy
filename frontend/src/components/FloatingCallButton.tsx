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
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Viralstan Academy"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-950/25 transition hover:scale-105 hover:bg-emerald-700 sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-3"
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </a>
      <a
        href={siteConfig.contact.phoneHref}
        aria-label={`Call Viralstan Academy at ${siteConfig.contact.phoneDisplay}`}
        className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#2546F0] text-white shadow-lg shadow-[#2546F0]/35 transition hover:scale-105 hover:bg-[#1A35C9] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3.5"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-sm font-semibold sm:inline">Call Admissions</span>
      </a>
    </div>
  );
}
