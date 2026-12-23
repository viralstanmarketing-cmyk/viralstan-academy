"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 lg:px-8">
      <div className="relative mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between rounded-[1.65rem] border border-white/80 bg-white/55 px-3 shadow-[0_12px_40px_rgba(37,70,240,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl sm:px-5">
        <BrandLogo />

        <nav className="hidden items-center gap-1 rounded-full border border-white/70 bg-white/25 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                  active
                    ? "bg-white/80 text-[#2546F0] shadow-[0_4px_16px_rgba(37,70,240,0.10),inset_0_1px_0_white]"
                    : "text-[#334155] hover:bg-white/60 hover:text-[#0F172A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-white/80 xl:inline-flex bg-white/55 px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-[inset_0_1px_0_white] transition hover:bg-white/85 hover:text-[#2546F0]"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            WhatsApp
          </a>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-br from-[#4965ff] via-[#2546F0] to-[#1935c9] whitespace-nowrap px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,70,240,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(37,70,240,0.32)]"
          >
            Enquire Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/55 text-[#0F172A] shadow-[inset_0_1px_0_white] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-3 top-full mt-2 overflow-hidden rounded-[1.35rem] sm:inset-x-5 border border-white/80 bg-white/70 shadow-[0_12px_30px_rgba(37,70,240,0.10),inset_0_1px_0_white] backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-medium ${
                      active
                        ? "bg-[#E9EEFF] text-[#2546F0]"
                        : "text-[#1E293B] hover:bg-[#F4F6FF]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#E2E8F0] pt-4">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8E0FB] bg-[#F4F6FF] px-3 py-2.5 text-sm font-semibold text-[#0F172A]"
                >
                  <PhoneCall className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                  Call Us
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <Link
                href="/contact#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#2546F0] px-4 py-3 text-sm font-semibold text-white"
              >
                Book Free Course Counselling
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
