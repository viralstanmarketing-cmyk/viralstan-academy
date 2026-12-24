import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${siteConfig.name} researches, writes, reviews and updates the guides and course information published on this website.`,
  alternates: { canonical: "/editorial-policy" },
};

const sections: LegalSection[] = [
  {
    id: "purpose",
    title: "Our purpose",
    body: (
      <p>
        The articles and course pages on this website exist to help learners, freelancers and
        business owners make informed decisions about digital marketing, AI workflows and
        e-commerce careers. We aim to publish content that is accurate, practical and useful
        first, and promotional second.
      </p>
    ),
  },
  {
    id: "authors",
    title: "Who writes our content",
    body: (
      <p>
        Articles are written or reviewed by {siteConfig.name} mentors and practitioners who work
        with the tools and platforms they describe. Every post shows its author, publication date
        and the date it was last updated. Trainer profiles are listed on our About page.
      </p>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy and sources",
    body: (
      <p>
        Facts, platform policies and statistics are checked against primary sources such as
        official documentation from Google, Meta, Amazon and other platforms. Where we cite a
        figure or a claim, we link to or name the source. We do not publish invented statistics,
        fabricated reviews or guaranteed-income promises.
      </p>
    ),
  },
  {
    id: "updates",
    title: "Updates and corrections",
    body: (
      <p>
        Digital marketing platforms change quickly, so we review important guides regularly and
        update them when tools, features or best practices change. If you spot an error, please
        write to {siteConfig.contact.email}; we will review it promptly and correct confirmed
        mistakes, noting the update date on the page.
      </p>
    ),
  },
  {
    id: "ai",
    title: "Use of AI tools",
    body: (
      <p>
        We teach and use AI-assisted workflows. Where AI tools help with research or drafting, a
        human editor reviews the result for accuracy, originality and usefulness before
        publication. AI is never a substitute for expert review.
      </p>
    ),
  },
  {
    id: "independence",
    title: "Independence and promotion",
    body: (
      <p>
        Course pages describe our own programs and clearly state fees, duration and delivery mode.
        Editorial guides are not paid placements. If content contains affiliate or sponsored
        material, it will be labelled as such.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact the editorial team",
    body: (
      <p>
        Questions, corrections or feedback: {siteConfig.contact.email} or {siteConfig.contact.phoneDisplay}
        {" "}({siteConfig.contact.timings}).
      </p>
    ),
  },
];

export default function EditorialPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Trust & Transparency"
      title="Editorial Policy"
      intro={`How ${siteConfig.name} researches, writes, reviews and updates the content on ${siteConfig.domain}.`}
      currentHref="/editorial-policy"
      sections={sections}
    />
  );
}
