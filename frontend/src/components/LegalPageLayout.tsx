import Link from "next/link";
import { PageMotionWrapper } from "@/components/PageMotionWrapper";
import { siteConfig } from "@/lib/site-config";

export const LEGAL_EFFECTIVE_DATE = "December 23, 2026";

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/refund-policy", label: "Refund Policy" },
  { href: "/editorial-policy", label: "Editorial Policy" },
];

export function LegalPageLayout({
  eyebrow,
  title,
  intro,
  currentHref,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  currentHref: string;
  sections: LegalSection[];
}) {
  return (
    <PageMotionWrapper>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2546F0]">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0F172A]">
          {title}
        </h1>
        <p className="mt-3 text-sm text-[#475569]">
          Effective Date: {LEGAL_EFFECTIVE_DATE} &bull; Applies to {siteConfig.domain}
        </p>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-[#475569]">{intro}</p>

        <nav
          aria-label="Legal pages"
          className="mt-6 flex flex-wrap gap-2.5 border-b border-[#D8E0FB] pb-6"
        >
          {legalLinks.map((l) => {
            const active = l.href === currentHref;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-[#2546F0] bg-[#2546F0] text-white"
                    : "border-[#D8E0FB] bg-white text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 space-y-5">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-2xl border border-[#D8E0FB] bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                <span className="mr-2 text-[#2546F0]">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#475569] [&_a]:font-semibold [&_a]:text-[#2546F0] [&_a:hover]:underline [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                {s.body}
              </div>
            </section>
          ))}

          <section className="rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF] p-6 text-sm leading-relaxed text-[#475569] sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Contact us</h2>
            <p className="mt-2">
              {siteConfig.name}, {siteConfig.contact.addressLine1} {siteConfig.contact.addressLine2}
              <br />
              Email:{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-[#2546F0] hover:underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              &bull; Phone:{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="font-semibold text-[#2546F0] hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <br />
              Timings: {siteConfig.contact.timings}
            </p>
          </section>
        </div>
      </div>
    </PageMotionWrapper>
  );
}
