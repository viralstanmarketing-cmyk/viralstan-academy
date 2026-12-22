import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof Error && err.message.startsWith("CORS:")) {
    res.status(403).json({ error: err.message });
    return;
  }

  console.error("Unhandled API error:", err);
  res.status(500).json({
    error: env.isProd
      ? "Internal server error"
      : err instanceof Error
        ? err.message
        : "Internal server error",
  });
}
