import type { NextFunction, Request, Response } from "express";
import {
  ADMIN_COOKIE_NAME,
  verifyAdminToken,
  type AdminTokenPayload,
} from "../lib/auth-jwt";

export interface AuthenticatedRequest extends Request {
  adminUser?: AdminTokenPayload;
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  const cookieToken =
    typeof req.cookies?.[ADMIN_COOKIE_NAME] === "string"
      ? req.cookies[ADMIN_COOKIE_NAME]
      : "";
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

  const token = cookieToken || bearerToken;
  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const payload = verifyAdminToken(token);
  if (!payload) {
    res.status(401).json({ error: "Invalid or expired session" });
    return;
  }

  req.adminUser = payload;
  next();
}
