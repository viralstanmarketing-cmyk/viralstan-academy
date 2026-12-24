import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const trackLinks = [
  { href: "/courses?category=programs", label: "Flagship Programs" },
  { href: "/courses?category=marketing", label: "Digital Marketing" },
  { href: "/courses?category=creative-and-web", label: "Creative & Web with AI" },
  { href: "/courses?category=earn-online", label: "Earn Online Tracks" },
  { href: "/courses?category=amazon", label: "Amazon Seller Suite" },
];

const academyLinks = [
  { href: "/about", label: "About & Trainers" },
  { href: "/courses", label: "All Courses" },
  { href: "/blog", label: "Career & Growth Blog" },
  { href: "/contact", label: "Admissions & Contact" },
  { href: "/privacy-policy", label: "Privacy, Terms & Refund Policy" },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#0B1120]">
      {children}
      <span className="mt-2 block h-[3px] w-9 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#8b5cf6]" aria-hidden="true" />
    </h3>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-[0.95rem] text-[#475569] transition-colors hover:text-[#6d3df0]"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#c9b8f7] transition-all group-hover:w-3 group-hover:bg-[#8b5cf6]" aria-hidden="true" />
      {children}
    </Link>
  );
}

function ContactRow({
  href,
  icon,
  tint,
  children,
  external,
}: {
  href?: string;
  icon: React.ReactNode;
  tint: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const body = (
    <>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tint}`}>{icon}</span>
      <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere] text-[0.95rem] leading-snug">{children}</span>
    </>
  );
  const cls = "flex items-center gap-3 text-[#334155]";
  return href ? (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${cls} transition-colors hover:text-[#6d3df0]`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[2.5rem] border-t border-white/80 bg-gradient-to-b from-[#fbf7ff] via-[#f3f0ff] to-[#eaf0ff] text-[#334155] shadow-[0_-20px_60px_-30px_rgba(139,92,246,0.35)]">
      {/* soft decorative glows */}
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#ff2d75]/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#2546F0]/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="min-w-0 space-y-5 lg:col-span-4">
            <BrandLogo large />
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-[#475569]">{siteConfig.description}</p>
            <a
              href={siteConfig.parentBrandUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d9ccfb] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#6d3df0] shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
            >
              Part of the Viralstan Brand
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Tracks */}
          <div className="min-w-0 lg:col-span-2">
            <ColumnHeading>Course Tracks</ColumnHeading>
            <ul className="mt-6 space-y-3">
              {trackLinks.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy */}
          <div className="min-w-0 lg:col-span-3">
            <ColumnHeading>Academy</ColumnHeading>
            <ul className="mt-6 space-y-3">
              {academyLinks.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0 lg:col-span-3">
            <ColumnHeading>Talk to Admissions</ColumnHeading>
            <ul className="mt-6 space-y-4">
              <li>
                <ContactRow
                  href={siteConfig.contact.phoneHref}
                  tint="bg-[#e4e9ff] text-[#2546F0]"
                  icon={<PhoneCall className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />}
                >
                  {siteConfig.contact.phoneDisplay}
                </ContactRow>
              </li>
              <li>
                <ContactRow
                  href={getWhatsAppUrl()}
                  external
                  tint="bg-[#d9f7e5] text-[#1faa59]"
                  icon={<WhatsAppIcon className="h-5 w-5" />}
                >
                  <span className="font-semibold text-[#128C4A]">WhatsApp Admissions Desk</span>
                </ContactRow>
              </li>
              <li>
                <ContactRow
                  href={`mailto:${siteConfig.contact.email}`}
                  tint="bg-[#ffe1ea] text-[#e11d62]"
                  icon={<Mail className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />}
                >
                  {siteConfig.contact.email}
                </ContactRow>
              </li>
              <li>
                <ContactRow
                  tint="bg-[#ece3ff] text-[#7c3aed]"
                  icon={<MapPin className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />}
                >
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </ContactRow>
              </li>
              <li>
                <ContactRow
                  tint="bg-[#fff0d6] text-[#d97706]"
                  icon={<Clock className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />}
                >
                  {siteConfig.contact.timings}
                </ContactRow>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#d9ccfb]/70 pt-7 text-sm text-[#64748B] sm:flex-row sm:items-center">
          <p className="flex flex-wrap items-center gap-x-1.5">
            &copy; 2026 {siteConfig.name}. All rights reserved.
            <span>
              · Developed by{" "}
              <a
                href={siteConfig.parentBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#6d3df0] transition-colors hover:text-[#ff2d75]"
              >
                Viralstan
              </a>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#6d3df0]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#6d3df0]">
              Terms of Use
            </Link>
            <Link href="/refund-policy" className="transition-colors hover:text-[#6d3df0]">
              Refund Policy
            </Link>
            <Link href="/editorial-policy" className="transition-colors hover:text-[#6d3df0]">
              Editorial Policy
            </Link>
            <Link href="/admin" className="text-[#94A3B8] transition-colors hover:text-[#6d3df0]">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
