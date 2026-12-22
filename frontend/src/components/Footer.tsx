import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#0B1120] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>
            <a
              href={siteConfig.parentBrandUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400 hover:text-sky-300"
            >
              Part of the Viralstan Brand
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Column 2: Course Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Course Tracks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/courses?category=programs" className="hover:text-white">
                  Flagship Programs
                </Link>
              </li>
              <li>
                <Link href="/courses?category=marketing" className="hover:text-white">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/courses?category=creative-and-web" className="hover:text-white">
                  Creative &amp; Web with AI
                </Link>
              </li>
              <li>
                <Link href="/courses?category=earn-online" className="hover:text-white">
                  Earn Online Tracks
                </Link>
              </li>
              <li>
                <Link href="/courses?category=amazon" className="hover:text-white">
                  Amazon Seller Suite
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Academy & Resources */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Academy
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white">
                  About &amp; Trainers
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Career &amp; Growth Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Admissions &amp; Contact
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-white">
                  Privacy, Terms &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Talk to Admissions
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-white"
                >
                  <PhoneCall className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-emerald-400 hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Admissions Desk
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/legal#privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/legal#terms" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/legal#refund-policy" className="hover:text-white">
              Refund Policy
            </Link>
            <Link href="/admin" className="text-slate-500 hover:text-slate-300">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
