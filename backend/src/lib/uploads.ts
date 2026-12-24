import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { env } from "../config/env";

export const MAX_THUMBNAIL_BYTES = 5 * 1024 * 1024; // 5 MB

export type AllowedImageFormat = "jpg" | "png" | "webp";

const ALLOWED_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

/**
 * Verifies real image binary magic bytes so spoofed MIME types or extensions are rejected.
 */
export function detectImageFormat(buffer: Buffer): AllowedImageFormat | null {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    return null;
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "png";
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }

  return null;
}

export function getCoursesUploadDir(): string {
  const dir = path.join(env.uploadDir, "courses");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export async function saveCourseThumbnail(
  buffer: Buffer,
  mimeType?: string,
): Promise<{ filename: string; relativePath: string; format: AllowedImageFormat }> {
  if (buffer.length === 0) {
    throw new Error("Uploaded file is empty.");
  }
  if (buffer.length > MAX_THUMBNAIL_BYTES) {
    throw new Error("Image size must not exceed 5 MB.");
  }
  if (mimeType && !ALLOWED_MIMES.has(mimeType.toLowerCase())) {
    throw new Error("Only JPG, PNG, and WebP images are allowed.");
  }

  const format = detectImageFormat(buffer);
  if (!format) {
    throw new Error("Invalid image file content. Please upload a valid JPG, PNG, or WebP image.");
  }

  const dir = getCoursesUploadDir();
  const filename = `course-${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${format}`;
  const destination = path.join(dir, filename);

  await fs.promises.writeFile(destination, buffer);

  return {
    filename,
    relativePath: `/uploads/courses/${filename}`,
    format,
  };
}

export function extractLocalCourseThumbnailFilename(imageUrl: string | null): string | null {
  if (!imageUrl) return null;
  const match = imageUrl.match(/\/uploads\/courses\/([a-zA-Z0-9._-]+)$/);
  return match ? match[1] : null;
}

export async function deleteLocalCourseThumbnailFile(filename: string): Promise<void> {
  if (!/^[a-zA-Z0-9._-]+$/.test(filename)) return;
  const filePath = path.join(getCoursesUploadDir(), filename);
  try {
    await fs.promises.unlink(filePath);
  } catch {
    // Ignore missing files
  }
}
