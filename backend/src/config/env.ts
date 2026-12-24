import path from "node:path";
import "dotenv/config";

const defaultJwtDevSecret = "dev-only-viralstan-academy-jwt-secret-change-in-prod";

export const env = {
  port: Number(process.env.PORT || 4000),
  nodeEnv: process.env.NODE_ENV || "development",
  isProd: process.env.NODE_ENV === "production",
  databaseUrl: process.env.DATABASE_URL?.trim() || "",
  jwtSecret:
    process.env.JWT_SECRET?.trim() ||
    (process.env.NODE_ENV === "production" ? "" : defaultJwtDevSecret),
  cookieCrossSite: process.env.COOKIE_CROSS_SITE === "true",
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  uploadDir: process.env.UPLOAD_DIR?.trim()
    ? path.resolve(process.env.UPLOAD_DIR.trim())
    : path.resolve(process.cwd(), "uploads"),
  publicBaseUrl: (process.env.PUBLIC_BASE_URL || "").trim().replace(/\/+$/, ""),
  adminSeedEmail: (
    process.env.ADMIN_SEED_EMAIL || "support@viralstanacademy.com"
  ).toLowerCase(),
  adminSeedPassword:
    process.env.ADMIN_SEED_PASSWORD || "ChangeMeBeforeLaunch!2026",
  adminSeedName: process.env.ADMIN_SEED_NAME || "Academy Admin",
};

if (env.isProd && !env.jwtSecret) {
  throw new Error("JWT_SECRET must be set in production.");
}
