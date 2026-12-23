import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `Fee refund, cancellation and batch transfer rules for ${siteConfig.name} courses.`,
  alternates: { canonical: "/refund-policy" },
};

const email = siteConfig.contact.email;

const sections: LegalSection[] = [
  {
    id: "before-you-enrol",
    title: "Before you enrol",
    body: (
      <p>
        We encourage every learner to attend a free counselling session or demo class before
        paying any fee. Please read the course details, duration, fees and batch timings carefully
        so that you enrol with full information.
      </p>
    ),
  },
  {
    id: "cancellation-before-start",
    title: "Cancellation before the batch starts",
    body: (
      <ul>
        <li>
          If you cancel in writing before your batch begins, you are eligible for a refund of the
          fees paid after deducting a 10% administrative and processing charge.
        </li>
        <li>
          If we cancel or reschedule a batch and cannot offer a suitable alternative, you will get
          a full refund of the fees paid for that batch.
        </li>
      </ul>
    ),
  },
  {
    id: "after-start",
    title: "After the batch starts",
    body: (
      <ul>
        <li>
          If you request cancellation within 3 days of the first class, a refund may be given for
          the unused portion of the fee, after deducting the 10% charge and the value of classes
          attended and material already delivered.
        </li>
        <li>
          After 3 days from the first class, or once digital study kits, recordings or full course
          access have been delivered, fees are non-refundable, except where required by
          applicable law.
        </li>
        <li>
          Fees paid for registration, certification, third-party tool subscriptions and
          exam or platform charges are non-refundable once used.
        </li>
      </ul>
    ),
  },
  {
    id: "batch-transfer",
    title: "Batch transfer and pausing",
    body: (
      <p>
        If you cannot attend your batch, you may request a transfer to a later batch of the same
        course, subject to seat availability and a written request made before your batch begins
        or within the first week. A transfer is allowed once, and the original fee stays valid for
        the new batch. Any difference in course fee must be paid by you.
      </p>
    ),
  },
  {
    id: "how-to-request",
    title: "How to request a refund",
    body: (
      <>
        <p>
          Send a written request to <a href={`mailto:${email}`}>{email}</a> from the email address
          you used at admission. Please include your name, mobile number, course, batch, payment
          receipt and the reason for cancellation.
        </p>
        <p>
          We will acknowledge your request within 3 working days and review it within 7 working
          days.
        </p>
      </>
    ),
  },
  {
    id: "refund-timeline",
    title: "Refund timeline and mode",
    body: (
      <p>
        Approved refunds are paid back through the same mode used for payment, or by bank
        transfer, within 7 to 10 working days of approval. Your bank or payment gateway may take
        extra time to show the amount in your account.
      </p>
    ),
  },
  {
    id: "exceptions",
    title: "Exceptions and your legal rights",
    body: (
      <p>
        No refund is given where a student is removed from a batch for misconduct, shares or
        resells course material, or provides false information. Nothing in this policy takes away
        any right you have under the Consumer Protection Act, 2019 or any other applicable law.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "Disputes",
    body: (
      <p>
        If you are not satisfied with our decision, please write to us and we will review it
        again. Any unresolved dispute is governed by the laws of India and the courts at SAS Nagar
        (Mohali), Punjab, as explained in our <a href="/terms">Terms of Use</a>.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal Information"
      title="Refund & Cancellation Policy"
      intro={`This policy explains how fee refunds, cancellations and batch transfers work at ${siteConfig.name}.`}
      currentHref="/refund-policy"
      sections={sections}
    />
  );
}
