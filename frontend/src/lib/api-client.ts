import { cacheLife, cacheTag } from "next/cache";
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

export async function getPublicCategories(): Promise<CategoryRecord[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  cacheTag("catalog");

  try {
    const res = await fetch(`${getServerBackendUrl()}/api/categories`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { categories: CategoryRecord[] };
    return data.categories;
  } catch {
    return [];
  }
}

export async function getPublicCourses(filters?: {
  categorySlug?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<CourseRecord[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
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
    return [];
  }
}

export async function getPublicCourseBySlug(slug: string): Promise<CourseRecord | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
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
    return null;
  }
}

export async function getPublicPosts(): Promise<PostRecord[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  cacheTag("posts");

  try {
    const res = await fetch(`${getServerBackendUrl()}/api/posts`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { posts: PostRecord[] };
    return data.posts;
  } catch {
    return [];
  }
}

export async function getPublicPostBySlug(slug: string): Promise<PostRecord | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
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
    return null;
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
