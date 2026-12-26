import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { env } from "../config/env";
import { isDatabaseConfigured, pool } from "./db";
import {
  deleteLocalCourseThumbnailFile,
  extractLocalCourseThumbnailFilename,
} from "./uploads";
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

interface DevStore {
  categories: CategoryRecord[];
  courses: CourseRecord[];
  posts: PostRecord[];
  enquiries: EnquiryRecord[];
}

interface CategoryRow extends RowDataPacket {
  id: string;
  slug: string;
  name: string;
  short_label: string;
  description: string;
  sort_order: number;
  is_published: number | boolean;
}

interface CourseRow extends RowDataPacket {
  id: string;
  slug: string;
  title: string;
  short_summary: string;
  description: string;
  category_id: string;
  category_slug: string;
  category_name: string;
  duration: string;
  mode: CourseModeType;
  fee: string;
  level: string;
  badge: string | null;
  image_url: string | null;
  outcomes: unknown;
  syllabus: unknown;
  faqs: unknown;
  is_featured: number | boolean;
  is_published: number | boolean;
  sort_order: number;
  created_at: Date | string;
  updated_at: Date | string;
}

interface EnquiryRow extends RowDataPacket {
  id: string;
  name: string;
  mobile: string | null;
  email: string | null;
  city: string;
  course_id: string | null;
  course_name: string;
  message: string | null;
  source_page: string | null;
  status: EnquiryStatusType;
  notes: string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

interface PostRow extends RowDataPacket {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author_name: string;
  read_time: string;
  is_published: number | boolean;
  published_at: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
}

interface AdminUserRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: string;
}

const DEV_STORE_PATH = path.join(process.cwd(), ".data", "dev-store.json");

function createId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

function parseJsonField<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function toIsoString(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
}

function mapCategoryRow(row: CategoryRow): CategoryRecord {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortLabel: row.short_label,
    description: row.description,
    order: Number(row.sort_order),
    isPublished: Boolean(row.is_published),
  };
}

function mapCourseRow(row: CourseRow): CourseRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    shortSummary: row.short_summary,
    description: row.description,
    categoryId: row.category_id,
    categorySlug: row.category_slug,
    categoryName: row.category_name,
    duration: row.duration,
    mode: row.mode,
    fee: row.fee,
    level: row.level,
    badge: row.badge,
    imageUrl: row.image_url ?? null,
    outcomes: parseJsonField<string[]>(row.outcomes, []),
    syllabus: parseJsonField<SyllabusModule[]>(row.syllabus, []),
    faqs: parseJsonField<CourseFaq[]>(row.faqs, []),
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    order: Number(row.sort_order),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapEnquiryRow(row: EnquiryRow): EnquiryRecord {
  return {
    id: row.id,
    name: row.name,
    mobile: row.mobile?.trim() ? row.mobile : null,
    email: row.email,
    city: row.city,
    courseId: row.course_id,
    courseName: row.course_name,
    message: row.message,
    sourcePage: row.source_page,
    status: row.status,
    notes: row.notes,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapPostRow(row: PostRow): PostRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category,
    authorName: row.author_name,
    readTime: row.read_time,
    isPublished: Boolean(row.is_published),
    publishedAt: toIsoString(row.published_at),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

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
      imageUrl: null,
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

export async function verifyAdminCredentials(email: string, password: string) {
  const normalized = email.toLowerCase();

  if (isDatabaseConfigured() && pool) {
    const [rows] = await pool.execute<AdminUserRow[]>(
      "SELECT id, name, email, password_hash, role FROM admin_users WHERE email = ? LIMIT 1",
      [normalized],
    );
    const user = rows[0];
    if (!user) return null;

    const ok = await bcrypt.compare(password, user.password_hash);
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
  if (isDatabaseConfigured() && pool) {
    const [rows] = await pool.execute<CategoryRow[]>(
      "SELECT id, slug, name, short_label, description, sort_order, is_published FROM categories WHERE is_published = 1 ORDER BY sort_order ASC",
    );
    return rows.map(mapCategoryRow);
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
  if (isDatabaseConfigured() && pool) {
    const categoryParam =
      filters?.categorySlug && filters.categorySlug !== "all"
        ? filters.categorySlug
        : null;
    const featuredParam = filters?.featuredOnly ? 1 : 0;
    const searchTerm = filters?.query?.trim()
      ? `%${filters.query.trim().toLowerCase()}%`
      : null;

    const [rows] = await pool.execute<CourseRow[]>(
      `SELECT
        c.id, c.slug, c.title, c.short_summary, c.description, c.category_id,
        cat.slug AS category_slug, cat.name AS category_name,
        c.duration, c.mode, c.fee, c.level, c.badge, c.image_url,
        c.outcomes, c.syllabus, c.faqs,
        c.is_featured, c.is_published, c.sort_order,
        c.created_at, c.updated_at
      FROM courses c
      INNER JOIN categories cat ON cat.id = c.category_id
      WHERE c.is_published = 1
        AND cat.is_published = 1
        AND (? IS NULL OR cat.slug = ?)
        AND (? = 0 OR c.is_featured = 1)
        AND (
          ? IS NULL
          OR LOWER(c.title) LIKE ?
          OR LOWER(c.short_summary) LIKE ?
          OR LOWER(cat.name) LIKE ?
        )
      ORDER BY cat.sort_order ASC, c.sort_order ASC`,
      [
        categoryParam,
        categoryParam,
        featuredParam,
        searchTerm,
        searchTerm,
        searchTerm,
        searchTerm,
      ],
    );
    return rows.map(mapCourseRow);
  }

  const store = readDevStore();
  const catOrder = new Map(store.categories.map((c) => [c.slug, c.order]));
  let courses = store.courses
    .filter((c) => c.isPublished)
    .sort((a, b) => {
      const diff = (catOrder.get(a.categorySlug) ?? 99) - (catOrder.get(b.categorySlug) ?? 99);
      return diff !== 0 ? diff : a.order - b.order;
    });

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
  if (isDatabaseConfigured() && pool) {
    const [rows] = await pool.execute<CourseRow[]>(
      `SELECT
        c.id, c.slug, c.title, c.short_summary, c.description, c.category_id,
        cat.slug AS category_slug, cat.name AS category_name,
        c.duration, c.mode, c.fee, c.level, c.badge, c.image_url,
        c.outcomes, c.syllabus, c.faqs,
        c.is_featured, c.is_published, c.sort_order,
        c.created_at, c.updated_at
      FROM courses c
      INNER JOIN categories cat ON cat.id = c.category_id
      WHERE c.slug = ? AND c.is_published = 1 AND cat.is_published = 1
      LIMIT 1`,
      [slug],
    );
    return rows[0] ? mapCourseRow(rows[0]) : null;
  }

  const store = readDevStore();
  return store.courses.map((c) => ({ ...c, imageUrl: c.imageUrl ?? null })).find((c) => c.slug === slug && c.isPublished) ?? null;
}

export async function getPublicPosts(): Promise<PostRecord[]> {
  if (isDatabaseConfigured() && pool) {
    const [rows] = await pool.execute<PostRow[]>(
      `SELECT id, slug, title, excerpt, content, category, author_name, read_time,
              is_published, published_at, created_at, updated_at
       FROM posts
       WHERE is_published = 1
       ORDER BY published_at DESC`,
    );
    return rows.map(mapPostRow);
  }

  const store = readDevStore();
  return store.posts
    .filter((p) => p.isPublished)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getPublicPostBySlug(slug: string): Promise<PostRecord | null> {
  if (isDatabaseConfigured() && pool) {
    const [rows] = await pool.execute<PostRow[]>(
      `SELECT id, slug, title, excerpt, content, category, author_name, read_time,
              is_published, published_at, created_at, updated_at
       FROM posts
       WHERE slug = ? AND is_published = 1
       LIMIT 1`,
      [slug],
    );
    return rows[0] ? mapPostRow(rows[0]) : null;
  }

  const store = readDevStore();
  return store.posts.find((p) => p.slug === slug && p.isPublished) ?? null;
}

export async function getAdminOverviewData() {
  if (isDatabaseConfigured() && pool) {
    const [[catRows], [courseRows], [enquiryRows], [postRows]] = await Promise.all([
      pool.execute<CategoryRow[]>(
        "SELECT id, slug, name, short_label, description, sort_order, is_published FROM categories ORDER BY sort_order ASC",
      ),
      pool.execute<CourseRow[]>(
        `SELECT
          c.id, c.slug, c.title, c.short_summary, c.description, c.category_id,
          cat.slug AS category_slug, cat.name AS category_name,
          c.duration, c.mode, c.fee, c.level, c.badge,
          c.outcomes, c.syllabus, c.faqs,
          c.is_featured, c.is_published, c.sort_order,
          c.created_at, c.updated_at
        FROM courses c
        INNER JOIN categories cat ON cat.id = c.category_id
        ORDER BY cat.sort_order ASC, c.sort_order ASC`,
      ),
      pool.execute<EnquiryRow[]>(
        `SELECT id, name, mobile, email, city, course_id, course_name,
                message, source_page, status, notes, created_at, updated_at
         FROM enquiries
         ORDER BY created_at DESC`,
      ),
      pool.execute<PostRow[]>(
        `SELECT id, slug, title, excerpt, content, category, author_name, read_time,
                is_published, published_at, created_at, updated_at
         FROM posts
         ORDER BY published_at DESC`,
      ),
    ]);

    return {
      databaseConnected: true,
      categories: catRows.map(mapCategoryRow),
      courses: courseRows.map(mapCourseRow),
      enquiries: enquiryRows.map(mapEnquiryRow),
      posts: postRows.map(mapPostRow),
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
  mobile: string | null;
  email: string;
  city: string;
  courseId: string | null;
  courseName: string;
  message: string | null;
  sourcePage: string | null;
}): Promise<EnquiryRecord> {
  if (isDatabaseConfigured() && pool) {
    let resolvedCourseId = input.courseId;
    if (resolvedCourseId) {
      const [existing] = await pool.execute<RowDataPacket[]>(
        "SELECT id FROM courses WHERE id = ? LIMIT 1",
        [resolvedCourseId],
      );
      if (existing.length === 0) resolvedCourseId = null;
    }

    const id = createId("enq");
    await pool.execute(
      `INSERT INTO enquiries
        (id, name, mobile, email, city, course_id, course_name, message, source_page, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW')`,
      [
        id,
        input.name,
        input.mobile ?? "",
        input.email,
        input.city,
        resolvedCourseId,
        input.courseName,
        input.message,
        input.sourcePage,
      ],
    );

    const [rows] = await pool.execute<EnquiryRow[]>(
      `SELECT id, name, mobile, email, city, course_id, course_name,
              message, source_page, status, notes, created_at, updated_at
       FROM enquiries
       WHERE id = ?
       LIMIT 1`,
      [id],
    );
    return mapEnquiryRow(rows[0]);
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

export async function getAdminEnquiries(): Promise<EnquiryRecord[]> {
  if (isDatabaseConfigured() && pool) {
    const [enquiryRows] = await pool.execute<EnquiryRow[]>(
      `SELECT id, name, mobile, email, city, course_id, course_name,
              message, source_page, status, notes, created_at, updated_at
       FROM enquiries
       ORDER BY created_at DESC`,
    );
    return enquiryRows.map(mapEnquiryRow);
  }

  const store = readDevStore();
  return [...store.enquiries].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function updateEnquiryStatusRecord(
  id: string,
  updates: {
    status?: EnquiryStatusType;
    notes?: string | null;
  },
): Promise<EnquiryRecord | null> {
  if (isDatabaseConfigured() && pool) {
    const [existingRows] = await pool.execute<EnquiryRow[]>(
      `SELECT id, name, mobile, email, city, course_id, course_name,
              message, source_page, status, notes, created_at, updated_at
       FROM enquiries
       WHERE id = ?
       LIMIT 1`,
      [id],
    );
    const existing = existingRows[0];
    if (!existing) return null;

    const nextStatus = updates.status ?? existing.status;
    const nextNotes = updates.notes !== undefined ? updates.notes : existing.notes;

    await pool.execute(
      "UPDATE enquiries SET status = ?, notes = ? WHERE id = ?",
      [nextStatus, nextNotes, id],
    );

    const [rows] = await pool.execute<EnquiryRow[]>(
      `SELECT id, name, mobile, email, city, course_id, course_name,
              message, source_page, status, notes, created_at, updated_at
       FROM enquiries
       WHERE id = ?
       LIMIT 1`,
      [id],
    );
    return rows[0] ? mapEnquiryRow(rows[0]) : null;
  }

  const store = readDevStore();
  const idx = store.enquiries.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  const current = store.enquiries[idx];
  store.enquiries[idx] = {
    ...current,
    status: updates.status ?? current.status,
    notes: updates.notes !== undefined ? updates.notes : current.notes,
    updatedAt: new Date().toISOString(),
  };
  writeDevStore(store);
  return store.enquiries[idx];
}

export async function deleteEnquiryRecord(id: string): Promise<boolean> {
  if (isDatabaseConfigured() && pool) {
    const [existing] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM enquiries WHERE id = ? LIMIT 1",
      [id],
    );
    if (existing.length === 0) return false;
    await pool.execute("DELETE FROM enquiries WHERE id = ?", [id]);
    return true;
  }

  const store = readDevStore();
  const prevLen = store.enquiries.length;
  store.enquiries = store.enquiries.filter((e) => e.id !== id);
  if (store.enquiries.length === prevLen) return false;
  writeDevStore(store);
  return true;
}

async function fetchCourseById(id: string): Promise<CourseRecord | null> {
  if (!pool) return null;
  const [rows] = await pool.execute<CourseRow[]>(
    `SELECT
      c.id, c.slug, c.title, c.short_summary, c.description, c.category_id,
      cat.slug AS category_slug, cat.name AS category_name,
      c.duration, c.mode, c.fee, c.level, c.badge,
      c.outcomes, c.syllabus, c.faqs,
      c.is_featured, c.is_published, c.sort_order,
      c.created_at, c.updated_at
    FROM courses c
    INNER JOIN categories cat ON cat.id = c.category_id
    WHERE c.id = ?
    LIMIT 1`,
    [id],
  );
  return rows[0] ? mapCourseRow(rows[0]) : null;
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
  imageUrl: string | null;
  outcomes: string[];
  syllabus: SyllabusModule[];
  faqs: CourseFaq[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
}): Promise<CourseRecord> {
  if (isDatabaseConfigured() && pool) {
    const outcomesJson = JSON.stringify(data.outcomes);
    const syllabusJson = JSON.stringify(data.syllabus);
    const faqsJson = JSON.stringify(data.faqs);

    if (data.id) {
      const existing = await fetchCourseById(data.id);
      await pool.execute(
        `UPDATE courses SET
          title = ?, slug = ?, category_id = ?, short_summary = ?, description = ?,
          duration = ?, mode = ?, fee = ?, level = ?, badge = ?, image_url = ?,
          outcomes = ?, syllabus = ?, faqs = ?,
          is_featured = ?, is_published = ?, sort_order = ?
         WHERE id = ?`,
        [
          data.title,
          data.slug,
          data.categoryId,
          data.shortSummary,
          data.description,
          data.duration,
          data.mode,
          data.fee,
          data.level,
          data.badge,
          data.imageUrl,
          outcomesJson,
          syllabusJson,
          faqsJson,
          data.isFeatured ? 1 : 0,
          data.isPublished ? 1 : 0,
          data.order,
          data.id,
        ],
      );
      const updated = await fetchCourseById(data.id);
      if (!updated) throw new Error("Course not found");
      if (existing?.imageUrl && existing.imageUrl !== data.imageUrl) {
        const oldFile = extractLocalCourseThumbnailFilename(existing.imageUrl);
        if (oldFile) {
          const [refs] = await pool.execute<RowDataPacket[]>(
            "SELECT id FROM courses WHERE image_url = ? LIMIT 1",
            [existing.imageUrl],
          );
          if (refs.length === 0) {
            await deleteLocalCourseThumbnailFile(oldFile);
          }
        }
      }
      return updated;
    }

    const id = createId("crs");
    await pool.execute(
      `INSERT INTO courses
        (id, title, slug, category_id, short_summary, description,
         duration, mode, fee, level, badge, image_url,
         outcomes, syllabus, faqs,
         is_featured, is_published, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.title,
        data.slug,
        data.categoryId,
        data.shortSummary,
        data.description,
        data.duration,
        data.mode,
        data.fee,
        data.level,
        data.badge,
        data.imageUrl,
        outcomesJson,
        syllabusJson,
        faqsJson,
        data.isFeatured ? 1 : 0,
        data.isPublished ? 1 : 0,
        data.order,
      ],
    );
    const created = await fetchCourseById(id);
    if (!created) throw new Error("Failed to read created course");
    return created;
  }

  const store = readDevStore();
  const cat = store.categories.find((c) => c.id === data.categoryId) ?? store.categories[0];
  const now = new Date().toISOString();

  if (data.id) {
    const idx = store.courses.findIndex((c) => c.id === data.id);
    if (idx === -1) throw new Error("Course not found");
    const prevImageUrl = store.courses[idx].imageUrl ?? null;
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
      imageUrl: data.imageUrl,
      outcomes: data.outcomes,
      syllabus: data.syllabus,
      faqs: data.faqs,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
      order: data.order,
      updatedAt: now,
    };
    writeDevStore(store);
    if (prevImageUrl && prevImageUrl !== data.imageUrl) {
      const oldFile = extractLocalCourseThumbnailFilename(prevImageUrl);
      if (oldFile && !store.courses.some((c) => c.imageUrl === prevImageUrl)) {
        await deleteLocalCourseThumbnailFile(oldFile);
      }
    }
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
    imageUrl: data.imageUrl,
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
  if (isDatabaseConfigured() && pool) {
    const existing = await fetchCourseById(id);
    if (!existing) return null;
    await pool.execute(
      "UPDATE courses SET is_published = ? WHERE id = ?",
      [isPublished ? 1 : 0, id],
    );
    return fetchCourseById(id);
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
  if (isDatabaseConfigured() && pool) {
    if (data.id) {
      await pool.execute(
        `UPDATE posts SET
          title = ?, slug = ?, excerpt = ?, content = ?,
          category = ?, author_name = ?, read_time = ?, is_published = ?
         WHERE id = ?`,
        [
          data.title,
          data.slug,
          data.excerpt,
          data.content,
          data.category,
          data.authorName,
          data.readTime,
          data.isPublished ? 1 : 0,
          data.id,
        ],
      );
      const [rows] = await pool.execute<PostRow[]>(
        `SELECT id, slug, title, excerpt, content, category, author_name, read_time,
                is_published, published_at, created_at, updated_at
         FROM posts WHERE id = ? LIMIT 1`,
        [data.id],
      );
      if (!rows[0]) throw new Error("Post not found");
      return mapPostRow(rows[0]);
    }

    const id = createId("post");
    await pool.execute(
      `INSERT INTO posts
        (id, title, slug, excerpt, content, category, author_name, read_time, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        data.title,
        data.slug,
        data.excerpt,
        data.content,
        data.category,
        data.authorName,
        data.readTime,
        data.isPublished ? 1 : 0,
      ],
    );
    const [rows] = await pool.execute<PostRow[]>(
      `SELECT id, slug, title, excerpt, content, category, author_name, read_time,
              is_published, published_at, created_at, updated_at
       FROM posts WHERE id = ? LIMIT 1`,
      [id],
    );
    if (!rows[0]) throw new Error("Failed to read created post");
    return mapPostRow(rows[0]);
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

export async function deleteCourseRecord(id: string): Promise<boolean> {
  if (isDatabaseConfigured() && pool) {
    const existing = await fetchCourseById(id);
    if (!existing) return false;
    await pool.execute("DELETE FROM courses WHERE id = ?", [id]);
    if (existing.imageUrl) {
      const oldFile = extractLocalCourseThumbnailFilename(existing.imageUrl);
      if (oldFile) {
        const [refs] = await pool.execute<RowDataPacket[]>(
          "SELECT id FROM courses WHERE image_url = ? LIMIT 1",
          [existing.imageUrl],
        );
        if (refs.length === 0) {
          await deleteLocalCourseThumbnailFile(oldFile);
        }
      }
    }
    return true;
  }

  const store = readDevStore();
  const target = store.courses.find((c) => c.id === id);
  if (!target) return false;
  store.courses = store.courses.filter((c) => c.id !== id);
  writeDevStore(store);
  if (target.imageUrl) {
    const oldFile = extractLocalCourseThumbnailFilename(target.imageUrl);
    if (oldFile && !store.courses.some((c) => c.imageUrl === target.imageUrl)) {
      await deleteLocalCourseThumbnailFile(oldFile);
    }
  }
  return true;
}

export async function deletePostRecord(id: string): Promise<boolean> {
  if (isDatabaseConfigured() && pool) {
    const [existing] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM posts WHERE id = ? LIMIT 1",
      [id],
    );
    if (existing.length === 0) return false;
    await pool.execute("DELETE FROM posts WHERE id = ?", [id]);
    return true;
  }

  const store = readDevStore();
  const prevLen = store.posts.length;
  store.posts = store.posts.filter((p) => p.id !== id);
  if (store.posts.length === prevLen) return false;
  writeDevStore(store);
  return true;
}
