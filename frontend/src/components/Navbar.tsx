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
    <header className="sticky top-0 z-40 border-b border-[#D8E0FB]/80 bg-[#F4F6FF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#E9EEFF] text-[#2546F0]"
                    : "text-[#334155] hover:bg-white/80 hover:text-[#0F172A]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition hover:border-[#2546F0]/40 hover:text-[#2546F0]"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            WhatsApp
          </a>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex items-center gap-2 rounded-full bg-[#2546F0] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#2546F0]/25 transition hover:bg-[#1A35C9]"
          >
            Enquire Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8E0FB] bg-white text-[#0F172A] md:hidden"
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
            className="overflow-hidden border-t border-[#D8E0FB] bg-white md:hidden"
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
