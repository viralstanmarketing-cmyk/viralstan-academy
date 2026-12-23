export type CourseModeType = "ONLINE" | "CLASSROOM" | "HYBRID";

export interface SyllabusModule {
  module: string;
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface SeedCategory {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  order: number;
  isPublished: boolean;
}

export interface SeedCourse {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  categorySlug: string;
  duration: string;
  mode: CourseModeType;
  fee: string;
  level: string;
  badge: string | null;
  outcomes: string[];
  syllabus: SyllabusModule[];
  faqs: CourseFaq[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
}

export interface SeedPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  readTime: string;
  isPublished: boolean;
  publishedAt: string;
}
