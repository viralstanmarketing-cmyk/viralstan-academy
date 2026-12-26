export interface TrainerProfile {
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  initials: string;
  photo?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  course: string;
  city: string;
  quote: string;
}

export interface StudentWorkItem {
  id: string;
  title: string;
  category: string;
  studentName: string;
  summary: string;
  deliverable: string;
}

/**
 * Central academy configuration.
 * Values here reflect academy-only facts and configurable placeholders
 * corresponding to the PRD's open launch questions.
 */
export const siteConfig = {
  name: "Viralstan Academy",
  shortName: "Viralstan Academy",
  domain: "viralstanacademy.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://viralstanacademy.com",
  parentBrandUrl: "https://viralstan.com",
  tagline: "Practical Digital Marketing, AI Creative & E-Commerce Training",
  description:
    "Career-ready courses in Digital Marketing with AI, Performance Marketing, Graphic & Video Creation, Freelancing, and Amazon Selling—taught through live projects in online and classroom batches.",
  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_ACADEMY_PHONE || "+91 98765 43210",
    phoneHref: `tel:${(process.env.NEXT_PUBLIC_ACADEMY_PHONE || "+919876543210").replace(/[^+\d]/g, "")}`,
    whatsappNumber: process.env.NEXT_PUBLIC_ACADEMY_WHATSAPP || "919876543210",
    email: process.env.NEXT_PUBLIC_ACADEMY_EMAIL || "support@viralstanacademy.com",
    addressLine1: "First Floor, Vista Business Tower, 103A, D270, Phase 8B, Industrial Area,",
    addressLine2: "Sector 74, Punjab 140307",
    timings: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    teachingModes: "Online Live + Mohali Classroom Batches",
    mapEmbedUrl:
      "https://www.google.com/maps?q=30.7085628,76.684032&z=17&hl=en&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/place/ViralStan+%7C+Digital+Marketing+Agency+in+Mohali/@30.7085628,76.684032,17z/data=!3m1!4b1!4m6!3m5!1s0x390feffc59c7ffc3:0xfb072e28d9468793!8m2!3d30.7085628!4d76.684032!16s%2Fg%2F11z3y0p5mm",
  },
  /** Public social profiles, used for schema `sameAs`. Set NEXT_PUBLIC_SOCIAL_URLS="url1,url2". */
  socialProfiles: (process.env.NEXT_PUBLIC_SOCIAL_URLS || "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean),
  geo: { latitude: 30.7085628, longitude: 76.684032 },
  address: {
    streetAddress: "First Floor, Vista Business Tower, 103A, D270, Phase 8B, Industrial Area",
    addressLocality: "Mohali",
    addressRegion: "Punjab",
    postalCode: "140307",
    addressCountry: "IN",
  },
  highlightsStrip: [
    "5 Career Tracks • 33 Practical Modules",
    "AI-Integrated Workflows in Every Batch",
    "Online Live & Classroom Learning Modes",
    "Live Ad Accounts, Stores & Portfolio Projects",
    "Small Cohort Mentorship & Doubt Sessions",
    "Freelancing, Job & Business Growth Tracks",
  ],
  trainers: [
    {
      name: "Aarav Sharma",
      role: "Lead Performance & AI Marketing Mentor",
      specialty: "Google Ads, Meta Ads & AI Funnel Strategy",
      experience: "7+ years mentoring & campaign execution",
      bio: "Guides students from core ad-account setup to structured media buying, conversion tracking, and AI-assisted campaign analysis.",
      initials: "AS",
    },
    {
      name: "Simran Kaur",
      role: "SEO, Content & Organic Growth Trainer",
      specialty: "Technical SEO, YouTube & Content Systems",
      experience: "6+ years in search & organic growth",
      bio: "Focuses on search intent, site architecture, content workflows, and building repeatable organic traffic channels.",
      initials: "SK",
    },
    {
      name: "Rohan Verma",
      role: "Creative, Web & AI Production Mentor",
      specialty: "Design, Video Editing, WordPress & Shopify",
      experience: "6+ years in brand design & storefronts",
      bio: "Helps learners build visual identities, short-form reels, and conversion-ready WordPress and Shopify websites using modern AI tools.",
      initials: "RV",
    },
    {
      name: "Neha Gupta",
      role: "Marketplace & Freelance Growth Trainer",
      specialty: "Amazon Seller Central, PPC, A+ Content & Freelancing",
      experience: "5+ years in marketplace & seller operations",
      bio: "Coaches aspiring sellers and freelancers on product research, listing optimization, Amazon PPC, and international client pitching.",
      initials: "NG",
    },
  ] as TrainerProfile[],
  studentWork: [
    {
      id: "sw-1",
      title: "D2C Skincare Launch Campaign Plan",
      category: "Performance Marketing",
      studentName: "Batch Cohort Project",
      summary:
        "Complete Meta Ads + Google Search funnel blueprint with audience segmentation, UTM tracking, and landing page wireframes.",
      deliverable: "Media Plan & Ad Creatives",
    },
    {
      id: "sw-2",
      title: "Local Clinic Technical SEO Audit",
      category: "SEO & Content",
      studentName: "Batch Cohort Project",
      summary:
        "Keyword clustering, schema markup recommendations, and 90-day content calendar built during live classroom labs.",
      deliverable: "SEO Roadmap & Schema Pack",
    },
    {
      id: "sw-3",
      title: "AI-Assisted Shopify Storefront & Reels",
      category: "Creative & Web",
      studentName: "Batch Cohort Project",
      summary:
        "Custom Shopify theme setup paired with product label mockups and 3 short-form product launch reels.",
      deliverable: "Live Store Prototype & Reels",
    },
    {
      id: "sw-4",
      title: "Amazon A+ Listing & PPC Structure",
      category: "Amazon Track",
      studentName: "Batch Cohort Project",
      summary:
        "Competitor gap research, backend search-term sheet, A+ content layout, and starter auto/manual PPC campaign tree.",
      deliverable: "A+ Wireframe & Keyword Sheet",
    },
  ] satisfies StudentWorkItem[],
  testimonials: [
    {
      id: "t-1",
      name: "Harpreet Singh",
      role: "Junior Performance Marketer",
      course: "Advanced Digital Marketing with AI",
      city: "Mohali",
      quote:
        "Working inside live ad dashboards instead of only watching slides made all the difference. I walked into interviews with real campaign audits to show.",
    },
    {
      id: "t-2",
      name: "Ananya Malhotra",
      role: "Freelance Web & Brand Designer",
      course: "Creative & Web with AI",
      city: "Chandigarh",
      quote:
        "Learning WordPress, Shopify, and AI creative workflows together helped me deliver complete brand-plus-store packages to my first freelance clients.",
    },
    {
      id: "t-3",
      name: "Karanveer Gill",
      role: "E-Commerce Seller",
      course: "Amazon Seller & PPC Track",
      city: "Ludhiana",
      quote:
        "The Amazon product research, A+ Content, and PPC sessions gave our family business a clear playbook to clean up listings and cut wasted ad spend.",
    },
    {
      id: "t-4",
      name: "Priya Nair",
      role: "Career Switcher",
      course: "Online Advanced Digital Marketing",
      city: "Bengaluru",
      quote:
        "Joining the evening online batch while working full-time was seamless. Weekly doubt clinics kept me accountable from Foundation through final portfolio.",
    },
  ] satisfies TestimonialItem[],
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMsg =
    "Hi Viralstan Academy team, I would like details about your upcoming course batches, fees, and timings.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
