import { Router } from "express";
import { isDatabaseConfigured } from "../lib/prisma";
import { checkRateLimit } from "../lib/rate-limit";
import {
  createEnquiryRecord,
  getPublicCategories,
  getPublicCourseBySlug,
  getPublicCourses,
  getPublicPostBySlug,
  getPublicPosts,
} from "../lib/repository";
import { enquirySchema } from "../lib/validation";

export const publicRouter = Router();

publicRouter.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "viralstan-academy-backend",
    databaseConnected: isDatabaseConfigured(),
  });
});

publicRouter.get("/categories", async (_req, res) => {
  const categories = await getPublicCategories();
  res.json({ categories });
});

publicRouter.get("/courses", async (req, res) => {
  const categorySlug =
    typeof req.query.category === "string" ? req.query.category : undefined;
  const query = typeof req.query.q === "string" ? req.query.q : undefined;
  const featuredOnly = req.query.featured === "true";

  const courses = await getPublicCourses({
    categorySlug,
    query,
    featuredOnly,
  });
  res.json({ courses });
});

publicRouter.get("/courses/:slug", async (req, res) => {
  const course = await getPublicCourseBySlug(String(req.params.slug));
  if (!course) {
    res.status(404).json({ error: "Course not found." });
    return;
  }
  res.json({ course });
});

publicRouter.get("/posts", async (_req, res) => {
  const posts = await getPublicPosts();
  res.json({ posts });
});

publicRouter.get("/posts/:slug", async (req, res) => {
  const post = await getPublicPostBySlug(String(req.params.slug));
  if (!post) {
    res.status(404).json({ error: "Article not found." });
    return;
  }
  res.json({ post });
});

publicRouter.post("/enquiries", async (req, res) => {
  const ip = req.ip || "unknown";
  const limit = checkRateLimit(`enquiry:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    res
      .status(429)
      .setHeader("Retry-After", String(limit.retryAfterSeconds))
      .json({
        error: `Too many enquiries submitted. Please try again in ${limit.retryAfterSeconds} seconds or contact us directly on WhatsApp.`,
      });
    return;
  }

  if (!req.body || typeof req.body !== "object") {
    res.status(400).json({ error: "Invalid request payload." });
    return;
  }

  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    res.status(400).json({
      error: firstIssue?.message || "Please check the enquiry form fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;

  // Silent honeypot drop for automated spam bots
  if (data.website && data.website.trim().length > 0) {
    res.status(200).json({ ok: true, id: "received" });
    return;
  }

  // Reject unrealistically fast automated submissions (< 1.2s)
  if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1200) {
    res.status(400).json({
      error: "Please take a moment to review your details before submitting.",
    });
    return;
  }

  const created = await createEnquiryRecord({
    name: data.name,
    mobile: data.mobile,
    email: data.email,
    city: data.city,
    courseId: data.courseId,
    courseName: data.courseName,
    message: data.message,
    sourcePage: data.sourcePage,
  });

  res.status(201).json({
    ok: true,
    enquiry: {
      id: created.id,
      courseName: created.courseName,
      createdAt: created.createdAt,
    },
  });
});
