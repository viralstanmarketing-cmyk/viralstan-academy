import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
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
};

export default async function ContactPage() {
  const courses = await getPublicCourses();
  const courseOptions = courses.map((c) => ({ id: c.id, title: c.title }));

  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
            Admissions &amp; Contact
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
            Let&apos;s plan your learning track
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Reach out by enquiry form, phone, or WhatsApp. Our team can help you pick between
            flagship programs and focused skill courses.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div
            id="enquiry-form"
            className="rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xs sm:p-9 lg:col-span-7"
          >
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Course Enquiry Form
            </h2>
            <p className="mt-1.5 mb-6 text-sm text-[#475569]">
              Fill in your details below and we will share batch dates, syllabus, and fee options.
            </p>
            <EnquiryForm courses={courseOptions} sourcePage="/contact" />
          </div>

          {/* Direct Channels + Address + Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Direct Contact Details
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E9EEFF] bg-[#F4F6FF]/70 p-4 transition hover:border-[#2546F0]/40"
                >
                  <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Phone Admissions
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0F172A]">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 transition hover:border-emerald-400"
                >
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      WhatsApp Desk
                    </p>
                    <p className="mt-0.5 font-display text-base font-bold text-[#0F172A]">
                      Chat directly for batch timings
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E9EEFF] bg-[#F4F6FF]/70 p-4 transition hover:border-[#2546F0]/40"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Email
                    </p>
                    <p className="mt-0.5 font-semibold text-[#0F172A]">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#E9EEFF] bg-[#F4F6FF]/70 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Campus Address
                    </p>
                    <p className="mt-0.5 text-[#0F172A]">
                      {siteConfig.contact.addressLine1}
                      <br />
                      {siteConfig.contact.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#E9EEFF] bg-[#F4F6FF]/70 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2546F0]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      Counselling Hours
                    </p>
                    <p className="mt-0.5 text-[#0F172A]">{siteConfig.contact.timings}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="overflow-hidden rounded-3xl border border-[#D8E0FB] bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-[#E9EEFF] px-6 py-4">
                <h3 className="font-display text-base font-bold text-[#0F172A]">Campus Map</h3>
                <a
                  href={siteConfig.contact.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2546F0] hover:underline"
                >
                  Open Full Map
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Viralstan Academy Campus Map"
                src={siteConfig.contact.mapEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </PageMotionWrapper>
  );
}
