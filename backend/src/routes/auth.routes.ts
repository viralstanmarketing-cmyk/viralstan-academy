import { Router } from "express";
import {
  clearAdminCookie,
  setAdminCookie,
  signAdminToken,
} from "../lib/auth-jwt";
import { checkRateLimit } from "../lib/rate-limit";
import { verifyAdminCredentials } from "../lib/repository";
import { loginSchema } from "../lib/validation";
import { requireAuth, type AuthenticatedRequest } from "../middleware/require-auth";

export const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const ip = req.ip || "unknown";
  const limit = checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    res.status(429).json({
      error: `Too many login attempts. Please try again in ${limit.retryAfterSeconds} seconds.`,
    });
    return;
  }

  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid email or password format.",
    });
    return;
  }

  const user = await verifyAdminCredentials(
    parsed.data.email,
    parsed.data.password,
  );
  if (!user) {
    res.status(401).json({ error: "Invalid email or password." });
    return;
  }

  const token = signAdminToken(user);
  setAdminCookie(res, token);

  res.json({
    ok: true,
    user: {
      id: user.sub,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

authRouter.post("/logout", (_req, res) => {
  clearAdminCookie(res);
  res.json({ ok: true });
});

authRouter.get("/me", requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    authenticated: true,
    user: {
      id: req.adminUser!.sub,
      name: req.adminUser!.name,
      email: req.adminUser!.email,
      role: req.adminUser!.role,
    },
  });
});
