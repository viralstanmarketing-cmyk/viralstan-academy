import fs from "node:fs";
import path from "node:path";
import type { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { env } from "../config/env";
import { isDatabaseConfigured, prisma } from "./prisma";
import {
  seedCategories,
  seedCourses,
  seedPosts,
  type CourseFaq,
  type CourseModeType,
  type SeedCategory,
  type SeedPost,
  type SyllabusModule,
} from "./seed-data";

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
  mobile: string;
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

interface DevStore {
  categories: CategoryRecord[];
  courses: CourseRecord[];
  posts: PostRecord[];
  enquiries: EnquiryRecord[];
}

const DEV_STORE_PATH = path.join(process.cwd(), ".data", "dev-store.json");

function createInitialStore(): DevStore {
  const now = new Date().toISOString();
  const categories = seedCategories.map((c) => ({ ...c }));
  const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

  const courses: CourseRecord[] = seedCourses.map((c) => {
    const cat = categoryBySlug.get(c.categorySlug)!;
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
      createdAt: now,
      updatedAt: now,
    };
  });

  const posts: PostRecord[] = seedPosts.map((p) => ({
    ...p,
    createdAt: p.publishedAt,
    updatedAt: p.publishedAt,
  }));

  return { categories, courses, posts, enquiries: [] };
}

function readDevStore(): DevStore {
  try {
    if (fs.existsSync(DEV_STORE_PATH)) {
      return JSON.parse(fs.readFileSync(DEV_STORE_PATH, "utf-8")) as DevStore;
    }
  } catch {
    // Fall back to fresh store
  }
  const initial = createInitialStore();
  writeDevStore(initial);
  return initial;
}

function writeDevStore(store: DevStore): void {
  fs.mkdirSync(path.dirname(DEV_STORE_PATH), { recursive: true });
  fs.writeFileSync(DEV_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

function mapPrismaCourse(row: {
  id: string;
  slug: string;
  title: string;
  shortSummary: string;
  description: string;
  categoryId: string;
  duration: string;
  mode: CourseModeType;
  fee: string;
  level: string;
  badge: string | null;
  outcomes: unknown;
  syllabus: unknown;
  faqs: unknown;
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
  category: { slug: string; name: string };
}): CourseRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortSummary: row.shortSummary,
    description: row.description,
    categoryId: row.categoryId,
    categorySlug: row.category.slug,
    categoryName: row.category.name,
    duration: row.duration,
    mode: row.mode,
    fee: row.fee,
    level: row.level,
    badge: row.badge,
    outcomes: Array.isArray(row.outcomes) ? (row.outcomes as string[]) : [],
    syllabus: Array.isArray(row.syllabus) ? (row.syllabus as SyllabusModule[]) : [],
    faqs: Array.isArray(row.faqs) ? (row.faqs as CourseFaq[]) : [],
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    order: row.order,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function verifyAdminCredentials(email: string, password: string) {
  const normalized = email.toLowerCase();

  if (isDatabaseConfigured() && prisma) {
    const user = await prisma.adminUser.findUnique({ where: { email: normalized } });
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return null;
    return {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }

  if (!env.isProd) {
    if (normalized === env.adminSeedEmail && password === env.adminSeedPassword) {
      return {
        sub: "dev-admin",
        email: env.adminSeedEmail,
        name: env.adminSeedName,
        role: "ADMIN",
      };
    }
  }

  return null;
}

export async function getPublicCategories(): Promise<CategoryRecord[]> {
  if (isDatabaseConfigured() && prisma) {
    const rows = await prisma.category.findMany({
      where: { isPublished: true },
      orderBy: { order: "asc" },
    });
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      shortLabel: r.shortLabel,
      description: r.description,
      order: r.order,
      isPublished: r.isPublished,
    }));
  }

  const store = readDevStore();
  return store.categories
    .filter((c) => c.isPublished)
    .sort((a, b) => a.order - b.order);
}

export async function getPublicCourses(filters?: {
  categorySlug?: string;
  query?: string;
  featuredOnly?: boolean;
}): Promise<CourseRecord[]> {
  let courses: CourseRecord[];

  if (isDatabaseConfigured() && prisma) {
    const rows = await prisma.course.findMany({
      where: {
        isPublished: true,
        category: { isPublished: true },
      },
      include: { category: { select: { slug: true, name: true } } },
      orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
    });
    courses = rows.map(mapPrismaCourse);
  } else {
    const store = readDevStore();
    const catOrder = new Map(store.categories.map((c) => [c.slug, c.order]));
    courses = store.courses
      .filter((c) => c.isPublished)
      .sort((a, b) => {
        const diff = (catOrder.get(a.categorySlug) ?? 99) - (catOrder.get(b.categorySlug) ?? 99);
        return diff !== 0 ? diff : a.order - b.order;
      });
  }

  if (filters?.categorySlug && filters.categorySlug !== "all") {
    courses = courses.filter((c) => c.categorySlug === filters.categorySlug);
  }
  if (filters?.featuredOnly) {
    courses = courses.filter((c) => c.isFeatured);
  }
  if (filters?.query && filters.query.trim()) {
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

export async function getPublicCourseBySlug(slug: string): Promise<CourseRecord | null> {
  if (isDatabaseConfigured() && prisma) {
    const row = await prisma.course.findFirst({
      where: { slug, isPublished: true },
      include: { category: { select: { slug: true, name: true } } },
    });
    return row ? mapPrismaCourse(row) : null;
  }

  const store = readDevStore();
  return store.courses.find((c) => c.slug === slug && c.isPublished) ?? null;
}

export async function getPublicPosts(): Promise<PostRecord[]> {
  if (isDatabaseConfigured() && prisma) {
    const rows = await prisma.post.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: "desc" },
    });
    return rows.map((r) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      content: r.content,
      category: r.category,
      authorName: r.authorName,
      readTime: r.readTime,
      isPublished: r.isPublished,
      publishedAt: r.publishedAt.toISOString(),
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  }

  const store = readDevStore();
  return store.posts
    .filter((p) => p.isPublished)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getPublicPostBySlug(slug: string): Promise<PostRecord | null> {
  if (isDatabaseConfigured() && prisma) {
    const r = await prisma.post.findFirst({ where: { slug, isPublished: true } });
    if (!r) return null;
    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      content: r.content,
      category: r.category,
      authorName: r.authorName,
      readTime: r.readTime,
      isPublished: r.isPublished,
      publishedAt: r.publishedAt.toISOString(),
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    };
  }

  const store = readDevStore();
  return store.posts.find((p) => p.slug === slug && p.isPublished) ?? null;
}

export async function getAdminOverviewData() {
  if (isDatabaseConfigured() && prisma) {
    const [categories, courses, enquiries, posts] = await Promise.all([
      prisma.category.findMany({ orderBy: { order: "asc" } }),
      prisma.course.findMany({
        include: { category: { select: { slug: true, name: true } } },
        orderBy: [{ category: { order: "asc" } }, { order: "asc" }],
      }),
      prisma.enquiry.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.post.findMany({ orderBy: { publishedAt: "desc" } }),
    ]);

    return {
      databaseConnected: true,
      categories: categories.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        shortLabel: c.shortLabel,
        description: c.description,
        order: c.order,
        isPublished: c.isPublished,
      })),
      courses: courses.map(mapPrismaCourse),
      enquiries: enquiries.map((e) => ({
        id: e.id,
        name: e.name,
        mobile: e.mobile,
        email: e.email,
        city: e.city,
        courseId: e.courseId,
        courseName: e.courseName,
        message: e.message,
        sourcePage: e.sourcePage,
        status: e.status as EnquiryStatusType,
        notes: e.notes,
        createdAt: e.createdAt.toISOString(),
        updatedAt: e.updatedAt.toISOString(),
      })),
      posts: posts.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        excerpt: r.excerpt,
        content: r.content,
        category: r.category,
        authorName: r.authorName,
        readTime: r.readTime,
        isPublished: r.isPublished,
        publishedAt: r.publishedAt.toISOString(),
        createdAt: r.createdAt.toISOString(),
        updatedAt: r.updatedAt.toISOString(),
      })),
    };
  }

  const store = readDevStore();
  return {
    databaseConnected: false,
    categories: [...store.categories].sort((a, b) => a.order - b.order),
    courses: [...store.courses],
    enquiries: [...store.enquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    ),
    posts: [...store.posts].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    ),
  };
}

export async function createEnquiryRecord(input: {
  name: string;
  mobile: string;
  email: string | null;
  city: string;
  courseId: string | null;
  courseName: string;
  message: string | null;
  sourcePage: string | null;
}): Promise<EnquiryRecord> {
  if (isDatabaseConfigured() && prisma) {
    let resolvedCourseId = input.courseId;
    if (resolvedCourseId) {
      const existing = await prisma.course.findUnique({
        where: { id: resolvedCourseId },
        select: { id: true },
      });
      if (!existing) resolvedCourseId = null;
    }

    const created = await prisma.enquiry.create({
      data: {
        name: input.name,
        mobile: input.mobile,
        email: input.email,
        city: input.city,
        courseId: resolvedCourseId,
        courseName: input.courseName,
        message: input.message,
        sourcePage: input.sourcePage,
        status: "NEW",
      },
    });

    return {
      id: created.id,
      name: created.name,
      mobile: created.mobile,
      email: created.email,
      city: created.city,
      courseId: created.courseId,
      courseName: created.courseName,
      message: created.message,
      sourcePage: created.sourcePage,
      status: created.status as EnquiryStatusType,
      notes: created.notes,
      createdAt: created.createdAt.toISOString(),
      updatedAt: created.updatedAt.toISOString(),
    };
  }

  const store = readDevStore();
  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name,
    mobile: input.mobile,
    email: input.email,
    city: input.city,
    courseId: input.courseId,
    courseName: input.courseName,
    message: input.message,
    sourcePage: input.sourcePage,
    status: "NEW",
    notes: null,
    createdAt: now,
    updatedAt: now,
  };
  store.enquiries.unshift(record);
  writeDevStore(store);
  return record;
}

export async function updateEnquiryStatusRecord(
  id: string,
  status: EnquiryStatusType,
  notes: string | null,
): Promise<EnquiryRecord | null> {
  if (isDatabaseConfigured() && prisma) {
    const existing = await prisma.enquiry.findUnique({ where: { id } });
    if (!existing) return null;
    const updated = await prisma.enquiry.update({
      where: { id },
      data: { status, notes },
    });
    return {
      id: updated.id,
      name: updated.name,
      mobile: updated.mobile,
      email: updated.email,
      city: updated.city,
      courseId: updated.courseId,
      courseName: updated.courseName,
      message: updated.message,
      sourcePage: updated.sourcePage,
      status: updated.status as EnquiryStatusType,
      notes: updated.notes,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    };
  }

  const store = readDevStore();
  const idx = store.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  store.enquiries[idx] = {
    ...store.enquiries[idx],
    status,
    notes,
    updatedAt: new Date().toISOString(),
  };
  writeDevStore(store);
  return store.enquiries[idx];
}

export async function upsertCourseRecord(data: {
  id?: string;
  title: string;
  slug: string;
  categoryId: string;
  shortSummary: string;
  description: string;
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
}): Promise<CourseRecord> {
  if (isDatabaseConfigured() && prisma) {
    const payload = {
      title: data.title,
      slug: data.slug,
      categoryId: data.categoryId,
      shortSummary: data.shortSummary,
      description: data.description,
      duration: data.duration,
      mode: data.mode,
      fee: data.fee,
      level: data.level,
      badge: data.badge,
      outcomes: data.outcomes as unknown as Prisma.InputJsonValue,
      syllabus: data.syllabus as unknown as Prisma.InputJsonValue,
      faqs: data.faqs as unknown as Prisma.InputJsonValue,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
      order: data.order,
    };

    const row = data.id
      ? await prisma.course.update({
          where: { id: data.id },
          data: payload,
          include: { category: { select: { slug: true, name: true } } },
        })
      : await prisma.course.create({
          data: payload,
          include: { category: { select: { slug: true, name: true } } },
        });
    return mapPrismaCourse(row);
  }

  const store = readDevStore();
  const cat = store.categories.find((c) => c.id === data.categoryId) ?? store.categories[0];
  const now = new Date().toISOString();

  if (data.id) {
    const idx = store.courses.findIndex((c) => c.id === data.id);
    if (idx === -1) throw new Error("Course not found");
    store.courses[idx] = {
      ...store.courses[idx],
      title: data.title,
      slug: data.slug,
      categoryId: cat.id,
      categorySlug: cat.slug,
      categoryName: cat.name,
      shortSummary: data.shortSummary,
      description: data.description,
      duration: data.duration,
      mode: data.mode,
      fee: data.fee,
      level: data.level,
      badge: data.badge,
      outcomes: data.outcomes,
      syllabus: data.syllabus,
      faqs: data.faqs,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
      order: data.order,
      updatedAt: now,
    };
    writeDevStore(store);
    return store.courses[idx];
  }

  const created: CourseRecord = {
    id: `crs-${Date.now()}`,
    slug: data.slug,
    title: data.title,
    shortSummary: data.shortSummary,
    description: data.description,
    categoryId: cat.id,
    categorySlug: cat.slug,
    categoryName: cat.name,
    duration: data.duration,
    mode: data.mode,
    fee: data.fee,
    level: data.level,
    badge: data.badge,
    outcomes: data.outcomes,
    syllabus: data.syllabus,
    faqs: data.faqs,
    isFeatured: data.isFeatured,
    isPublished: data.isPublished,
    order: data.order,
    createdAt: now,
    updatedAt: now,
  };
  store.courses.push(created);
  writeDevStore(store);
  return created;
}

export async function toggleCoursePublishedRecord(
  id: string,
  isPublished: boolean,
): Promise<CourseRecord | null> {
  if (isDatabaseConfigured() && prisma) {
    const existing = await prisma.course.findUnique({ where: { id } });
    if (!existing) return null;
    const row = await prisma.course.update({
      where: { id },
      data: { isPublished },
      include: { category: { select: { slug: true, name: true } } },
    });
    return mapPrismaCourse(row);
  }

  const store = readDevStore();
  const idx = store.courses.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  store.courses[idx] = {
    ...store.courses[idx],
    isPublished,
    updatedAt: new Date().toISOString(),
  };
  writeDevStore(store);
  return store.courses[idx];
}

export async function upsertPostRecord(data: {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  readTime: string;
  isPublished: boolean;
}): Promise<PostRecord> {
  if (isDatabaseConfigured() && prisma) {
    const row = data.id
      ? await prisma.post.update({
          where: { id: data.id },
          data: {
            title: data.title,
            slug: data.slug,
            excerpt: data.excerpt,
            content: data.content,
            category: data.category,
            authorName: data.authorName,
            readTime: data.readTime,
            isPublished: data.isPublished,
          },
        })
      : await prisma.post.create({
          data: {
            title: data.title,
            slug: data.slug,
            excerpt: data.excerpt,
            content: data.content,
            category: data.category,
            authorName: data.authorName,
            readTime: data.readTime,
            isPublished: data.isPublished,
          },
        });
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: row.content,
      category: row.category,
      authorName: row.authorName,
      readTime: row.readTime,
      isPublished: row.isPublished,
      publishedAt: row.publishedAt.toISOString(),
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    };
  }

  const store = readDevStore();
  const now = new Date().toISOString();
  if (data.id) {
    const idx = store.posts.findIndex((p) => p.id === data.id);
    if (idx === -1) throw new Error("Post not found");
    store.posts[idx] = {
      ...store.posts[idx],
      ...data,
      updatedAt: now,
    };
    writeDevStore(store);
    return store.posts[idx];
  }

  const created: PostRecord = {
    id: `post-${Date.now()}`,
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    content: data.content,
    category: data.category,
    authorName: data.authorName,
    readTime: data.readTime,
    isPublished: data.isPublished,
    publishedAt: now,
    createdAt: now,
    updatedAt: now,
  };
  store.posts.unshift(created);
  writeDevStore(store);
  return created;
}
