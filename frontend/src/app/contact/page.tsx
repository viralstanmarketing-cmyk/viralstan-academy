import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, PhoneCall, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { contactFaqs } from "@/lib/seo-content";
import { pageSocial, webPageSchema } from "@/lib/seo";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { getPublicCourses } from "@/lib/api-client";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact & Admissions",
  description:
    "Contact Viralstan Academy via enquiry form, phone, or WhatsApp for batch schedules, course fees, and campus directions.",
  alternates: {
    canonical: "/contact",
  },
  ...pageSocial({
    title: "Contact & Admissions | Viralstan Academy",
    description:
      "Contact Viralstan Academy via enquiry form, phone, or WhatsApp for batch schedules, course fees, and campus directions.",
    path: "/contact",
  }),
};

export default async function ContactPage() {
  const courses = await getPublicCourses();
  const courseOptions = courses.map((c) => ({ id: c.id, title: c.title }));

  const { contact } = siteConfig;

  const channels = [
    {
      href: contact.phoneHref,
      icon: <PhoneCall className="h-5 w-5" aria-hidden="true" />,
      tone: "bg-[#2546F0]/10 text-[#2546F0]",
      label: "Phone Admissions",
      value: contact.phoneDisplay,
    },
    {
      href: getWhatsAppUrl(),
      external: true,
      icon: <WhatsAppIcon className="h-5 w-5" />,
      tone: "bg-[#25D366]/15 text-[#16a34a]",
      label: "WhatsApp Desk",
      value: "Chat for batch timings",
    },
    {
      href: `mailto:${contact.email}`,
      icon: <Mail className="h-5 w-5" aria-hidden="true" />,
      tone: "bg-[#8b5cf6]/10 text-[#8b5cf6]",
      label: "Email",
      value: contact.email,
    },
  ];

  return (
    <PageMotionWrapper>
      <JsonLd
        data={webPageSchema({
          type: "ContactPage",
          path: "/contact",
          name: "Contact & Admissions",
          description:
            "Contact Viralstan Academy for batch schedules, course fees, and campus directions.",
        })}
      />
      <Breadcrumbs visible={false} crumbs={[{ name: "Contact", path: "/contact" }]} />
      {/* Hero */}
      <section className="relative -mt-[5rem] flex min-h-[52svh] flex-col justify-center overflow-hidden bg-[#0b0b1a] pb-24 pt-[8rem] sm:min-h-[56svh] sm:pb-32 sm:pt-[9.5rem]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_32rem_at_50%_10%,rgba(139,92,246,0.22),transparent_65%),linear-gradient(180deg,rgba(11,11,26,0.65)_0%,#0b0b1a_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#ff2d75]/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-3xl" />
        <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:px-4 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#ff7aa8]" aria-hidden="true" />
            Admissions &amp; Contact
          </div>
          <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:mt-6 sm:text-6xl sm:tracking-[-0.04em] lg:text-[4.25rem]">
            Let&apos;s plan your <span className="accent-serif text-white">learning track.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-6 sm:text-lg">
            Reach out by enquiry form, phone, or WhatsApp. Our team can help you pick between
            flagship programs and focused skill courses.
          </p>
        </div>
      </section>

      <div className="bg-gradient-to-b from-[#0b0b1a] via-[#EEF2FF] to-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <div className="relative z-10 -mt-12 grid grid-cols-1 gap-6 sm:-mt-16 sm:gap-8 lg:grid-cols-12">
            {/* Enquiry form */}
            <div
              id="enquiry-form"
              className="min-w-0 w-full rounded-2xl border border-[#D8E0FB] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(37,70,240,0.35)] sm:rounded-3xl sm:p-9 lg:col-span-7"
            >
              <h2 className="font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                Course Enquiry Form
              </h2>
              <p className="mb-5 mt-1.5 text-sm text-[#475569] sm:mb-6">
                Fill in your details below and we will share batch dates, syllabus, and fee options.
              </p>
              <EnquiryForm courses={courseOptions} sourcePage="/contact" />
            </div>

            {/* Direct channels */}
            <div className="min-w-0 w-full space-y-4 lg:col-span-5">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-w-0 w-full items-center gap-3 rounded-2xl border border-[#D8E0FB] bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-[#2546F0]/40 hover:shadow-[0_18px_40px_-18px_rgba(37,70,240,0.35)] sm:gap-4 sm:rounded-3xl sm:p-5"
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl sm:h-12 sm:w-12 ${c.tone}`}>
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      {c.label}
                    </span>
                    <span className="mt-0.5 block break-words [overflow-wrap:anywhere] font-display text-sm font-bold text-[#0F172A] sm:text-base">
                      {c.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#94A3B8] transition group-hover:text-[#2546F0]"
                    aria-hidden="true"
                  />
                </a>
              ))}

              <div className="min-w-0 w-full rounded-2xl border border-[#D8E0FB] bg-white p-4 shadow-xs sm:rounded-3xl sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#ff2d75]/10 text-[#ff2d75] sm:h-12 sm:w-12">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Campus Address
                    </p>
                    <p className="mt-1 break-words leading-relaxed text-[#0F172A]">
                      {contact.addressLine1} {contact.addressLine2}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 border-t border-[#E9EEFF] pt-4 sm:gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0D9488]/10 text-[#0D9488] sm:h-12 sm:w-12">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Counselling Hours
                    </p>
                    <p className="mt-1 break-words text-[#0F172A]">{contact.timings}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-8 min-w-0 w-full overflow-hidden rounded-2xl border border-[#D8E0FB] bg-white shadow-[0_24px_60px_-28px_rgba(37,70,240,0.3)] sm:mt-12 sm:rounded-[2rem]">
            <div className="flex flex-col gap-3 border-b border-[#E9EEFF] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                  Visit our campus
                </h2>
                <p className="mt-0.5 text-sm text-[#475569]">
                  ViralStan, Sector 74, Mohali &mdash; {contact.teachingModes}
                </p>
              </div>
              <a
                href={contact.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:opacity-90 sm:w-auto"
              >
                Get Directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Viralstan Academy Campus Map"
              src={contact.mapEmbedUrl}
              className="h-72 w-full border-0 sm:h-[26rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <FaqSection
        id="contact-faq"
        eyebrow="Admissions FAQ"
        title="Before you get in touch"
        items={contactFaqs}
      />
    </PageMotionWrapper>
  );
}
