import jwt from "jsonwebtoken";
import type { Response } from "express";
import { env } from "../config/env";

export const ADMIN_COOKIE_NAME = "va_admin_token";

export interface AdminTokenPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
}

export function signAdminToken(payload: AdminTokenPayload): string {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: "12h",
  });
}

export function verifyAdminToken(token: string): AdminTokenPayload | null {
  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    if (typeof decoded === "string" || !decoded) return null;
    const sub = typeof decoded.sub === "string" ? decoded.sub : "";
    const email = typeof decoded.email === "string" ? decoded.email : "";
    const name = typeof decoded.name === "string" ? decoded.name : "";
    const role = typeof decoded.role === "string" ? decoded.role : "ADMIN";
    if (!sub || !email) return null;
    return { sub, email, name, role };
  } catch {
    return null;
  }
}

export function setAdminCookie(
  res: Response,
  token: string
): void {
  res.cookie(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProd || env.cookieCrossSite,
    sameSite: env.cookieCrossSite ? "none" : "lax",
    domain: process.env.COOKIE_DOMAIN || undefined,
    path: "/",
    maxAge: 1000 * 60 * 60 * 12,
  });
}

export function clearAdminCookie(res: Response): void {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd || env.cookieCrossSite,
    sameSite: env.cookieCrossSite ? "none" : "lax",
    domain: process.env.COOKIE_DOMAIN || undefined,
    path: "/",
  });
}