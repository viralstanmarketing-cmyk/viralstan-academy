"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { getPublicApiUrl } from "@/lib/api-types";

const inputClass =
  "w-full rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/70 py-3.5 pl-12 pr-4 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2546F0]/10";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${getPublicApiUrl()}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setError(data.error || "Invalid email or password. Please try again.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to reach the backend authentication server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-4 py-10 sm:py-14">
      {/* soft background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#C9D3FF]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#F3D4FF]/60 blur-3xl"
      />

      <div className="relative grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#D8E0FB] bg-white shadow-2xl shadow-[#2546F0]/10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Brand panel */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2546F0] via-[#4B3FE0] to-[#7A3FE0] p-9 text-white lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-[#FF5BC8]/20 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Secure staff area
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight">
              Run the academy from one dashboard.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Manage courses, publish blog posts and follow up on student enquiries.
            </p>
          </div>

          <ul className="relative mt-10 space-y-3.5 text-sm font-medium">
            {[
              { Icon: BookOpen, text: "Add and update courses" },
              { Icon: PenLine, text: "Publish blog posts" },
              { Icon: Inbox, text: "Track student enquiries" },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </aside>

        {/* Form panel */}
        <div className="p-6 sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <BrandLogo />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Staff Portal
            </span>
          </div>

          <h1 className="mt-8 font-display text-3xl font-bold text-[#0F172A]">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Sign in to manage Viralstan Academy courses, blog posts, and student enquiries.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
              >
                Staff Email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7C8BB5]"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="support@viralstanacademy.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7C8BB5]"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter staff password"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#7C8BB5] transition hover:bg-[#E9EEFF] hover:text-[#2546F0]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2546F0] to-[#5B3FE0] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#2546F0]/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#2546F0]/30 disabled:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                "Sign In to Dashboard"
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-[#E9EEFF] pt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] transition hover:text-[#2546F0]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Return to public website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
