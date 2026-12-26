import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid staff email."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  mobile: z
    .string()
    .trim()
    .optional()
    .nullable()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true;
        const digits = val.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      },
      { message: "Please enter a valid 10 to 15 digit mobile number." },
    )
    .transform((v) => (v ? v : null)),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(191, "Email must be under 191 characters."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(80, "City name must be under 80 characters."),
  courseId: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  courseName: z
    .string()
    .trim()
    .min(2, "Please select a course.")
    .max(140, "Course name is too long."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters.")
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  sourcePage: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  // Honeypot anti-spam field — real users leave this blank
  website: z.string().optional().default(""),
  // Client render timestamp for instant-bot-submission protection
  startedAt: z.number().optional(),
});

export const enquiryStatusSchema = z
  .object({
    status: z.enum(["NEW", "CONTACTED", "ENROLLED"]).optional(),
    notes: z
      .string()
      .trim()
      .max(1000, "Staff notes must be under 1000 characters.")
      .optional()
      .nullable()
      .transform((v) => (v === undefined ? undefined : v ? v : null)),
  })
  .refine((data) => data.status !== undefined || data.notes !== undefined, {
    message: "Provide at least status or notes to update.",
  });

export const syllabusModuleSchema = z.object({
  module: z.string().trim().min(1).max(60),
  title: z.string().trim().min(2).max(160),
  topics: z.array(z.string().trim().min(1).max(240)).min(1),
});

export const courseFaqSchema = z.object({
  question: z.string().trim().min(3).max(240),
  answer: z.string().trim().min(3).max(1000),
});

export const courseMutationSchema = z.object({
  title: z.string().trim().min(3, "Course title is required.").max(140),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens."),
  categoryId: z.string().trim().min(1, "Category is required."),
  shortSummary: z.string().trim().min(10).max(320),
  description: z.string().trim().min(20).max(3000),
  duration: z.string().trim().min(2).max(60),
  mode: z.enum(["ONLINE", "CLASSROOM", "HYBRID"]),
  fee: z.string().trim().min(1).max(80),
  level: z.string().trim().min(2).max(60).default("Beginner to Advanced"),
  badge: z
    .string()
    .trim()
    .max(40)
    .optional()
    .nullable()
    .transform((v) => (v ? v : null)),
  imageUrl: z
    .string()
    .trim()
    .max(500, "Image URL must be under 500 characters.")
    .refine(
      (val) => !val || /^https?:\/\/.+/.test(val) || val.startsWith("/uploads/"),
      "Image URL must be a valid http(s) URL or uploaded image path.",
    )
    .optional()
    .nullable()
    .transform((v) => (v ? v : null)),
  outcomes: z.array(z.string().trim().min(2).max(240)).min(1),
  syllabus: z.array(syllabusModuleSchema).min(1),
  faqs: z.array(courseFaqSchema).default([]),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  order: z.number().int().min(0).max(999).default(0),
});

export const postMutationSchema = z.object({
  title: z.string().trim().min(5).max(180),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens."),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(30).max(20000),
  category: z.string().trim().min(2).max(60),
  authorName: z.string().trim().min(2).max(80),
  readTime: z.string().trim().min(2).max(30).default("5 min read"),
  isPublished: z.boolean().default(true),
});
