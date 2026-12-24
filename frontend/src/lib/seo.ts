import { siteConfig } from "@/lib/site-config";
import type { CourseRecord, PostRecord } from "@/lib/api-types";

export const baseUrl = siteConfig.siteUrl.replace(/\/+$/, "");
export const absUrl = (path: string) => `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
export const logoUrl = absUrl("/assests/academy-logo.png");

const ORG_ID = `${baseUrl}/#organization`;
const SITE_ID = `${baseUrl}/#website`;

export interface FaqItem {
  question: string;
  answer: string;
}
export interface Crumb {
  name: string;
  path: string;
}

/** Serialise JSON-LD safely for inline <script> usage. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationSchema() {
  const { contact, address, geo } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: "Viralstan",
    url: baseUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    image: logoUrl,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    parentOrganization: { "@type": "Organization", name: "Viralstan", url: siteConfig.parentBrandUrl },
    telephone: contact.phoneDisplay,
    email: contact.email,
    address: { "@type": "PostalAddress", ...address },
    geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude },
    hasMap: contact.mapDirectionsUrl,
    areaServed: [{ "@type": "City", name: "Mohali" }, { "@type": "Country", name: "India" }],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "admissions",
        telephone: contact.phoneDisplay,
        email: contact.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Punjabi"],
      },
    ],
    ...(siteConfig.socialProfiles.length ? { sameAs: siteConfig.socialProfiles } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: baseUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${baseUrl}/courses?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "Blog";

export function webPageSchema(opts: {
  type?: PageType;
  path: string;
  name: string;
  description: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${absUrl(opts.path)}#webpage`,
    url: absUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function howToSchema(opts: { name: string; description: string; steps: { name: string; text: string }[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    step: opts.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function personSchemas() {
  return siteConfig.trainers.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/about#${t.initials.toLowerCase()}`,
    name: t.name,
    jobTitle: t.role,
    description: t.bio,
    knowsAbout: t.specialty.split(/,|&/).map((x) => x.trim()).filter(Boolean),
    worksFor: { "@id": ORG_ID },
  }));
}

function parseFee(fee: string): string | null {
  const n = fee.replace(/[^\d.]/g, "");
  return n && Number(n) > 0 ? n : null;
}

const MODE_SCHEMA: Record<CourseRecord["mode"], string> = {
  ONLINE: "online",
  CLASSROOM: "onsite",
  HYBRID: "blended",
};

export function courseSchema(course: CourseRecord) {
  const price = parseFee(course.fee);
  const url = absUrl(`/courses/${course.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.title,
    description: course.description || course.shortSummary,
    url,
    inLanguage: "en-IN",
    provider: { "@id": ORG_ID },
    educationalLevel: course.level,
    teaches: course.outcomes,
    ...(course.imageUrl ? { image: course.imageUrl } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: MODE_SCHEMA[course.mode],
      courseWorkload: course.duration,
    },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            category: "Paid",
            price,
            priceCurrency: "INR",
            url,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export function blogPostingSchema(post: PostRecord) {
  const url = absUrl(`/blog/${post.slug}`);
  const words = post.content.trim().split(/\s+/).length;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    wordCount: words,
    inLanguage: "en-IN",
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: [logoUrl],
    author: { "@type": "Person", name: post.authorName },
    publisher: { "@id": ORG_ID },
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absUrl(it.path),
    })),
  };
}

/** Per-page social metadata helper so every page gets OG + Twitter tags. */
export function pageSocial(opts: { title: string; description: string; path: string }) {
  return {
    openGraph: {
      type: "website" as const,
      locale: "en_IN",
      siteName: siteConfig.name,
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [{ url: "/assests/academy-logo.png", alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: opts.title,
      description: opts.description,
      images: ["/assests/academy-logo.png"],
    },
  };
}
