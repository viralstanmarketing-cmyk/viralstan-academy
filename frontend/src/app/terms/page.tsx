import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms and conditions for using the ${siteConfig.name} website and enrolling in its courses.`,
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: (
      <p>
        By using this website or enrolling in a course, you agree to these Terms of Use. If you do
        not agree, please do not use the website or our services. You confirm that you are at
        least 18 years old, or are using the services with the involvement of a parent or legal
        guardian.
      </p>
    ),
  },
  {
    id: "services",
    title: "Our services",
    body: (
      <p>
        {siteConfig.name} provides practical training in digital marketing, performance
        marketing, graphic and video creation, web development, freelancing and e-commerce through
        online live and classroom batches. Course content, duration, fees, trainers, tools and
        schedules shown on the website are for information and may change from time to time to
        reflect industry practice.
      </p>
    ),
  },
  {
    id: "enrolment-fees",
    title: "Enrolment and fees",
    body: (
      <ul>
        <li>Enrolment is confirmed only after the registration fee or agreed instalment is received.</li>
        <li>Fees must be paid as per the schedule shared at the time of admission.</li>
        <li>Seats are limited and are allotted on a first-come, first-served basis.</li>
        <li>
          Refunds and cancellations are governed by our <a href="/refund-policy">Refund Policy</a>.
        </li>
      </ul>
    ),
  },
  {
    id: "student-conduct",
    title: "Student conduct",
    body: (
      <>
        <p>As a student or visitor, you agree to:</p>
        <ul>
          <li>Give correct and complete information in forms and admission documents.</li>
          <li>Behave respectfully towards trainers, staff and other students.</li>
          <li>Not share your login, class links or recordings with anyone outside your batch.</li>
          <li>Not use the website or our labs for unlawful, harmful or fraudulent activity.</li>
        </ul>
        <p>
          We may suspend or end access, without refund of fees already paid, for serious or
          repeated violation of these rules.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <p>
        All syllabi, study material, templates, recorded sessions, project guides, logos and
        website content belong to {siteConfig.name} or its licensors and are protected under the
        Copyright Act, 1957 and other applicable laws. They are given to enrolled students for
        personal learning only. You may not copy, record, resell, share or publish them
        commercially without our written permission.
      </p>
    ),
  },
  {
    id: "no-guarantee",
    title: "No guarantee of jobs or income",
    body: (
      <p>
        We provide practical training and portfolio guidance. Career, job, freelance or business
        outcomes depend on your own attendance, effort, assignments and market conditions. We do
        not promise guaranteed placement, salary or earnings. Case studies and results shown on
        the website are examples and not a promise of similar results.
      </p>
    ),
  },
  {
    id: "third-party-tools",
    title: "Third-party tools and platforms",
    body: (
      <p>
        Our courses use third-party platforms such as Google, Meta, Amazon, Shopify, WordPress and
        AI tools. Their features, prices and policies are controlled by them and may change. We are
        not responsible for any change, suspension or loss caused by those platforms.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, {siteConfig.name} is not liable for any indirect or
        consequential loss arising from use of the website or courses, or from interruptions
        beyond our reasonable control. Our total liability for any claim is limited to the fees
        you paid for the course concerned. Nothing in these terms limits any right you have under
        the Consumer Protection Act, 2019.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The updated version applies from the
        effective date shown on this page. Continued use of the website means you accept the
        changes.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and jurisdiction",
    body: (
      <p>
        These terms are governed by the laws of India, including the Indian Contract Act, 1872 and
        the Information Technology Act, 2000. Any dispute is subject to the exclusive jurisdiction
        of the courts at SAS Nagar (Mohali), Punjab, without affecting any right you have to
        approach a consumer commission under the Consumer Protection Act, 2019. We encourage you
        to first contact us so we can try to resolve the matter amicably.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Information"
      title="Terms of Use"
      intro={`These terms apply when you use ${siteConfig.domain} or enrol in a course at ${siteConfig.name}. Please read them carefully.`}
      currentHref="/terms"
      sections={sections}
    />
  );
}
