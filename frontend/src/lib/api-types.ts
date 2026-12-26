import type {
  CourseFaq,
  CourseModeType,
  SeedCategory,
  SeedPost,
  SyllabusModule,
} from "@/lib/seed-data";

export type EnquiryStatusType = "NEW" | "CONTACTED" | "ENROLLED";
export type CategoryRecord = SeedCategory;

export interface CourseRecord {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  duration: string;
  mode: CourseModeType;
  fee: string;
  level: string;
  badge: string | null;
  imageUrl: string | null;
  outcomes: string[];
  syllabus: SyllabusModule[];
  faqs: CourseFaq[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface PostRecord extends SeedPost {
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  mobile: string | null;
  email: string | null;
  city: string;
  courseId: string | null;
  courseName: string;
  message: string | null;
  sourcePage: string | null;
  status: EnquiryStatusType;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserSession {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AdminOverviewResponse {
  databaseConnected: boolean;
  categories: CategoryRecord[];
  courses: CourseRecord[];
  enquiries: EnquiryRecord[];
  posts: PostRecord[];
}

export function getPublicApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL ||  "https://api.viralstanacademy.com").replace(
    /\/+$/,
    "",
  );
}
