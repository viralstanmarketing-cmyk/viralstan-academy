import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { env } from "../config/env";
import {
  deleteCourseRecord,
  deleteEnquiryRecord,
  deletePostRecord,
  getAdminEnquiries,
  getAdminOverviewData,
  toggleCoursePublishedRecord,
  updateEnquiryStatusRecord,
  upsertCourseRecord,
  upsertPostRecord,
} from "../lib/repository";
import { MAX_THUMBNAIL_BYTES, saveCourseThumbnail } from "../lib/uploads";
import {
  courseMutationSchema,
  enquiryStatusSchema,
  postMutationSchema,
} from "../lib/validation";
import { requireAuth } from "../middleware/require-auth";

export const adminRouter = Router();

adminRouter.use(requireAuth);

const thumbnailUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_THUMBNAIL_BYTES,
    files: 1,
  },
});

const toggleOnlySchema = z.object({
  isPublished: z.boolean(),
});

adminRouter.post("/uploads/course-thumbnail", (req, res) => {
  thumbnailUpload.single("thumbnail")(req, res, async (uploadErr) => {
    if (uploadErr) {
      if (uploadErr instanceof multer.MulterError && uploadErr.code === "LIMIT_FILE_SIZE") {
        res.status(400).json({ error: "Image size must not exceed 5 MB." });
        return;
      }
      res.status(400).json({
        error: uploadErr instanceof Error ? uploadErr.message : "Invalid file upload.",
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: "Please select an image file to upload." });
      return;
    }

    try {
      const saved = await saveCourseThumbnail(req.file.buffer, req.file.mimetype);
      const baseUrl = env.publicBaseUrl || `${req.protocol}://${req.get("host")}`;
      const imageUrl = `${baseUrl}${saved.relativePath}`;
      res.status(201).json({
        ok: true,
        imageUrl,
        filename: saved.filename,
        format: saved.format,
      });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : "Unable to process image upload.",
      });
    }
  });
});

adminRouter.get("/overview", async (_req, res) => {
  const overview = await getAdminOverviewData();
  res.json(overview);
});

adminRouter.get("/courses", async (_req, res) => {
  const overview = await getAdminOverviewData();
  res.json({ courses: overview.courses, categories: overview.categories });
});

adminRouter.post("/courses", async (req, res) => {
  const parsed = courseMutationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid course fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const course = await upsertCourseRecord(parsed.data);
    res.status(201).json({ course });
  } catch (err) {
    console.error("Create course error:", err);
    res.status(400).json({
      error: "Failed to create course. Ensure the slug is unique.",
    });
  }
});

adminRouter.patch("/courses/:id", async (req, res) => {
  const id = String(req.params.id);
  const body = req.body;
  if (!body || typeof body !== "object") {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  try {
    if (
      "isPublished" in body &&
      Object.keys(body).length === 1 &&
      typeof (body as { isPublished: unknown }).isPublished === "boolean"
    ) {
      const parsedToggle = toggleOnlySchema.parse(body);
      const updated = await toggleCoursePublishedRecord(id, parsedToggle.isPublished);
      if (!updated) {
        res.status(404).json({ error: "Course not found" });
        return;
      }
      res.json({ course: updated });
      return;
    }

    const parsed = courseMutationSchema.safeParse(body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || "Invalid course fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const updated = await upsertCourseRecord({ ...parsed.data, id });
    res.json({ course: updated });
  } catch (err) {
    console.error("Update course error:", err);
    res.status(400).json({ error: "Unable to update course." });
  }
});

adminRouter.delete("/courses/:id", async (req, res) => {
  const id = String(req.params.id);
  try {
    const deleted = await deleteCourseRecord(id);
    if (!deleted) {
      res.status(404).json({ error: "Course not found" });
      return;
    }
    res.json({ ok: true, id });
  } catch (err) {
    console.error("Delete course error:", err);
    res.status(400).json({ error: "Unable to delete course." });
  }
});

adminRouter.get("/enquiries", async (_req, res) => {
  try {
    const enquiries = await getAdminEnquiries();
    res.json({ enquiries });
  } catch (err) {
    console.error("List enquiries error:", err);
    res.status(500).json({ error: "Unable to load enquiries." });
  }
});

adminRouter.patch("/enquiries/:id", async (req, res) => {
  const id = String(req.params.id);
  const parsed = enquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid enquiry update.",
    });
    return;
  }

  try {
    const updated = await updateEnquiryStatusRecord(id, {
      status: parsed.data.status,
      notes: parsed.data.notes,
    });
    if (!updated) {
      res.status(404).json({ error: "Enquiry not found" });
      return;
    }
    res.json({ enquiry: updated });
  } catch (err) {
    console.error("Update enquiry error:", err);
    res.status(500).json({ error: "Unable to update enquiry." });
  }
});

adminRouter.delete("/enquiries/:id", async (req, res) => {
  const id = String(req.params.id);
  try {
    const deleted = await deleteEnquiryRecord(id);
    if (!deleted) {
      res.status(404).json({ error: "Enquiry not found" });
      return;
    }
    res.json({ ok: true, id });
  } catch (err) {
    console.error("Delete enquiry error:", err);
    res.status(500).json({ error: "Unable to delete enquiry." });
  }
});

adminRouter.post("/posts", async (req, res) => {
  const parsed = postMutationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid blog post fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const post = await upsertPostRecord(parsed.data);
    res.status(201).json({ post });
  } catch (err) {
    console.error("Create post error:", err);
    res.status(400).json({
      error: "Unable to create post. Ensure slug is unique.",
    });
  }
});

adminRouter.patch("/posts/:id", async (req, res) => {
  const id = String(req.params.id);
  const parsed = postMutationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid blog post fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const post = await upsertPostRecord({ ...parsed.data, id });
    res.json({ post });
  } catch (err) {
    console.error("Update post error:", err);
    res.status(400).json({ error: "Unable to update post." });
  }
});

adminRouter.delete("/posts/:id", async (req, res) => {
  const id = String(req.params.id);
  try {
    const deleted = await deletePostRecord(id);
    if (!deleted) {
      res.status(404).json({ error: "Post not found" });
      return;
    }
    res.json({ ok: true, id });
  } catch (err) {
    console.error("Delete post error:", err);
    res.status(400).json({ error: "Unable to delete post." });
  }
});
