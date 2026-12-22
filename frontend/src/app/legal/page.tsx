import type { Metadata } from "next";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Legal Policies — Privacy, Terms & Refund Policy",
  description:
    "Read Viralstan Academy's Privacy Policy, Terms of Use, and Fee Refund Policy.",
  alternates: {
    canonical: "/legal",
  },
};

export default function LegalPage() {
  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
          Legal Information
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A]">
          Privacy Policy, Terms &amp; Refund Policy
        </h1>
        <p className="mt-3 text-sm text-[#475569]">
          Effective Date: December 22, 2026 &bull; Applies to {siteConfig.domain}
        </p>

        <nav
          aria-label="Legal sections"
          className="mt-6 flex flex-wrap gap-2.5 border-b border-[#D8E0FB] pb-6"
        >
          <a
            href="#privacy-policy"
            className="rounded-full border border-[#D8E0FB] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
          >
            Privacy Policy
          </a>
          <a
            href="#terms"
            className="rounded-full border border-[#D8E0FB] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
          >
            Terms of Use
          </a>
          <a
            href="#refund-policy"
            className="rounded-full border border-[#D8E0FB] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
          >
            Refund Policy
          </a>
        </nav>

        <div className="mt-8 space-y-8">
          <section
            id="privacy-policy"
            className="scroll-mt-24 rounded-3xl border border-[#D8E0FB] bg-white p-7 sm:p-9"
          >
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Privacy Policy</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              <p>
                {siteConfig.name} collects enquiry information you voluntarily submit—such as your
                name, mobile number, optional email address, city, and preferred course—solely to
                share syllabus details, batch schedules, fee information, and admission assistance.
              </p>
              <p>
                We do not sell or rent learner contact details to third-party data brokers. Access
                to submitted enquiries is restricted to authorized academy staff through
                authenticated administrative controls.
              </p>
              <p>
                You may request updates or deletion of your enquiry data at any time by emailing{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#2546F0] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </section>

          <section
            id="terms"
            className="scroll-mt-24 rounded-3xl border border-[#D8E0FB] bg-white p-7 sm:p-9"
          >
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Terms of Use</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              <p>
                All course syllabi, training templates, recorded sessions, and project guides
                provided by {siteConfig.name} are intended for personal educational use by enrolled
                students and may not be redistributed or resold commercially.
              </p>
              <p>
                Course schedules, trainer assignments, and tool stacks may be updated periodically to
                reflect current industry practices across search, social, AI, and marketplace
                platforms.
              </p>
              <p>
                Career outcomes depend on individual attendance, assignment completion, and market
                conditions; {siteConfig.name} provides practical training and portfolio guidance
                rather than guaranteed job placement promises.
              </p>
            </div>
          </section>

          <section
            id="refund-policy"
            className="scroll-mt-24 rounded-3xl border border-[#D8E0FB] bg-white p-7 sm:p-9"
          >
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Refund Policy</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              <p>
                Learners are encouraged to attend a counselling session or demo before confirming
                enrollment. Any batch transfer or seat cancellation request must be submitted in
                writing to{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#2546F0] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
              <p>
                Full or partial refund eligibility is governed by the enrollment terms shared at
                registration (such as requests made prior to batch commencement vs. after initial
                classes begin). Once digital study kits or full course access are delivered, fees
                are non-refundable except where required by applicable law.
              </p>
            </div>
          </section>
        </div>
      </div>
    </PageMotionWrapper>
  );
}
