import fs from "node:fs";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { env } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { adminRouter } from "./routes/admin.routes";
import { authRouter } from "./routes/auth.routes";
import { publicRouter } from "./routes/public.routes";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  fs.mkdirSync(env.uploadDir, { recursive: true });

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );
  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / curl / same-origin requests with no Origin header
        if (!origin) {
          callback(null, true);
          return;
        }
        if (env.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error(`CORS: Origin ${origin} is not allowed`));
      },
      credentials: true,
      methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );

  app.use(cookieParser());
  app.use(express.json({ limit: "1mb" }));

  // Serve persistent uploaded course thumbnails with long-lived cache headers
  app.use(
    "/uploads",
    express.static(env.uploadDir, {
      maxAge: "7d",
      immutable: true,
    }),
  );

  app.use("/api", publicRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/admin", adminRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Endpoint not found" });
  });

  app.use(errorHandler);

  return app;
}
