import { cacheLife, cacheTag } from "next/cache";
import { seedCategories, seedCourses, seedPosts } from "@/lib/seed-data";
import type {
  AdminOverviewResponse,
  AdminUserSession,
  CategoryRecord,
  CourseRecord,
  EnquiryRecord,
  EnquiryStatusType,
  PostRecord,
} from "@/lib/api-types";

export type {
  AdminOverviewResponse,
  AdminUserSession,
  CategoryRecord,
  CourseRecord,
  EnquiryRecord,
  EnquiryStatusType,
  PostRecord,
};

export function getServerBackendUrl(): string {
  return (
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "https://api.viralstanacademy.com"
  ).replace(/\/+$/, "");
}

function getFallbackCategories(): CategoryRecord[] {
  return [...seedCategories].sort((a, b) => a.order - b.order);
}

function getFallbackCourses(): CourseRecord[] {
  const catBySlug = new Map(seedCategories.map((c) => [c.slug, c]));
  return seedCourses.map((c) => {
    const cat = catBySlug.get(c.categorySlug)!;
    return {
      id: c.id,
      slug: c.slug,
      title: c.title,
      shortSummary: c.shortSummary,
      description: c.description,
      categoryId: cat.id,
      categorySlug: cat.slug,
      categoryName: cat.name,
      duration: c.duration,
      mode: c.mode,
      fee: c.fee,
      level: c.level,
      badge: c.badge,
      outcomes: c.outcomes,
      syllabus: c.syllabus,
      faqs: c.faqs,
      isFeatured: c.isFeatured,
      isPublished: c.isPublished,
      order: c.order,
      createdAt: "2026-12-22T00:00:00.000Z",
      updatedAt: "2026-12-22T00:00:00.000Z",
    };
  });
}

function getFallbackPosts(): PostRecord[] {
  return seedPosts.map((p) => ({
    ...p,
    createdAt: p.publishedAt,
    updatedAt: p.publishedAt,
  }));
}

export async function getPublicCategories(): Promise<CategoryRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  try {
    const res = await fetch(`${getServerBackendUrl()}/api/categories`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { categories: CategoryRecord[] };
    return data.categories;
  } catch {
    return getFallbackCategories();
  }
}

export async function getPublicCourses(filters?: {
  categorySlug?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<CourseRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  try {
    const url = new URL(`${getServerBackendUrl()}/api/courses`);
    if (filters?.categorySlug && filters.categorySlug !== "all") {
      url.searchParams.set("category", filters.categorySlug);
    }
    if (filters?.query?.trim()) {
      url.searchParams.set("q", filters.query.trim());
    }
    if (filters?.featuredOnly) {
      url.searchParams.set("featured", "true");
    }

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { courses: CourseRecord[] };
    return data.courses;
  } catch {
    let courses = getFallbackCourses();
    if (filters?.categorySlug && filters.categorySlug !== "all") {
      courses = courses.filter((c) => c.categorySlug === filters.categorySlug);
    }
    if (filters?.featuredOnly) {
      courses = courses.filter((c) => c.isFeatured);
    }
    if (filters?.query?.trim()) {
      const q = filters.query.trim().toLowerCase();
      courses = courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.shortSummary.toLowerCase().includes(q) ||
          c.categoryName.toLowerCase().includes(q),
      );
    }
    return courses;
  }
}

export async function getPublicCourseBySlug(slug: string): Promise<CourseRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");

  try {
    const res = await fetch(
      `${getServerBackendUrl()}/api/courses/${encodeURIComponent(slug)}`,
    );
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { course: CourseRecord };
    return data.course;
  } catch {
    return getFallbackCourses().find((c) => c.slug === slug) ?? null;
  }
}

export async function getPublicPosts(): Promise<PostRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  try {
    const res = await fetch(`${getServerBackendUrl()}/api/posts`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { posts: PostRecord[] };
    return data.posts;
  } catch {
    return getFallbackPosts();
  }
}

export async function getPublicPostBySlug(slug: string): Promise<PostRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");

  try {
    const res = await fetch(
      `${getServerBackendUrl()}/api/posts/${encodeURIComponent(slug)}`,
    );
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { post: PostRecord };
    return data.post;
  } catch {
    return getFallbackPosts().find((p) => p.slug === slug) ?? null;
  }
}

export async function getAdminSessionFromCookies(
  cookieHeader: string,
): Promise<AdminUserSession | null> {
  if (!cookieHeader) return null;
  try {
    const res = await fetch(`${getServerBackendUrl()}/api/auth/me`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { user?: AdminUserSession };
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function getAdminOverview(
  cookieHeader: string,
): Promise<AdminOverviewResponse | null> {
  if (!cookieHeader) return null;
  try {
    const res = await fetch(`${getServerBackendUrl()}/api/admin/overview`, {
      headers: { cookie: cookieHeader },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as AdminOverviewResponse;
  } catch {
    return null;
  }
}
