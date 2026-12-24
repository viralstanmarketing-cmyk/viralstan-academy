import { siteConfig } from "@/lib/site-config";
import type { FaqItem } from "@/lib/seo";

const { contact } = siteConfig;

export const coursesFaqs: FaqItem[] = [
  {
    question: "What courses does Viralstan Academy offer?",
    answer:
      "Viralstan Academy offers practical career courses across Digital Marketing with AI, Performance Marketing (Google Ads and Meta Ads), SEO and content, Creative and Web with AI (design, video, WordPress, Shopify), Freelancing, and Amazon Seller training. Browse the full list on the Courses page and filter by track.",
  },
  {
    question: "Are the courses online or in a classroom?",
    answer: `Batches run in both formats: ${contact.teachingModes}. Each course page shows whether it is online live, classroom, or a hybrid of both.`,
  },
  {
    question: "Where is the Viralstan Academy campus?",
    answer: `The classroom campus is at ${contact.addressLine1} ${contact.addressLine2} (Mohali). You can find it on Google Maps from the Contact page.`,
  },
  {
    question: "Do I need prior experience to join?",
    answer:
      "No. Each course page lists its level, and the programs are designed for students, job seekers, career switchers, freelancers, and business owners. Beginners start from fundamentals; more advanced tracks build on them.",
  },
  {
    question: "How do I get the fees and batch dates?",
    answer: `Fees and the duration are shown on every course card. For current batch dates, submit the enquiry form or call ${contact.phoneDisplay} (${contact.timings}). You can also message us on WhatsApp.`,
  },
  {
    question: "Will I work on real projects?",
    answer:
      "Yes. Training is built around live platform labs and portfolio-ready deliverables such as ad blueprints, SEO audits, storefronts, and marketplace listings, with feedback in small cohorts.",
  },
];

export const aboutFaqs: FaqItem[] = [
  {
    question: "What is Viralstan Academy?",
    answer:
      "Viralstan Academy is a practical training institute in Mohali, Punjab, offering online and classroom courses in digital marketing, AI creative workflows, e-commerce, freelancing, and Amazon selling. It is guided by the agency standards of viralstan.com.",
  },
  {
    question: "Who are the courses designed for?",
    answer:
      "College students and fresh graduates, job seekers and career switchers, working professionals, freelancers, and business owners or Amazon sellers who want to grow their own brands.",
  },
  {
    question: "How is the teaching different from classroom theory?",
    answer:
      "Sessions run inside real tools such as ad managers, analytics, WordPress, Shopify, and Seller Central. Mentors review assignments and audits, and weekly doubt clinics keep learners on track in small cohorts.",
  },
  {
    question: "Does Viralstan Academy offer online classes?",
    answer: `Yes. We run ${contact.teachingModes.toLowerCase()}, so learners can join live online or attend in Mohali.`,
  },
  {
    question: "How can I visit the campus or attend a demo?",
    answer: `Book free counselling through the enquiry form, call ${contact.phoneDisplay}, or message us on WhatsApp. Our team is available ${contact.timings}.`,
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "What are the counselling hours?",
    answer: `Our admissions team is available ${contact.timings}.`,
  },
  {
    question: "How can I contact Viralstan Academy?",
    answer: `Use the enquiry form on this page, call ${contact.phoneDisplay}, send a WhatsApp message, or email ${contact.email}.`,
  },
  {
    question: "Where is Viralstan Academy located?",
    answer: `${contact.addressLine1} ${contact.addressLine2} The map on this page opens Google Maps directions.`,
  },
  {
    question: "How soon will I hear back after submitting the enquiry form?",
    answer:
      "Our admissions team follows up on enquiries during counselling hours with batch dates, syllabus, and fee options.",
  },
];

export const blogFaqs: FaqItem[] = [
  {
    question: "What topics does the Viralstan Academy blog cover?",
    answer:
      "Practical guides on digital marketing careers, AI workflows, SEO, paid advertising, freelancing, and Amazon seller growth, written by our mentors.",
  },
  {
    question: "Who writes the articles?",
    answer:
      "Articles are written by Viralstan Academy mentors and practitioners. Each post shows its author, publication date, and last-updated date.",
  },
];
