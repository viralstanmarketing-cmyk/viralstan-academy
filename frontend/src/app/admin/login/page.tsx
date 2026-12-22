"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Lock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { getPublicApiUrl } from "@/lib/api-types";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
    <div className="flex min-h-[85vh] flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#D8E0FB] bg-white p-8 shadow-xl shadow-[#2546F0]/5">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Staff Portal
          </span>
        </div>

        <h1 className="mt-6 font-display text-2xl font-bold text-[#0F172A]">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-sm text-[#475569]">
          Sign in to manage Viralstan Academy courses, blog posts, and student enquiries.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
            >
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@viralstanacademy.com"
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/70 px-4 py-3 text-sm text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter staff password"
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/70 px-4 py-3 text-sm text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2546F0] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1A35C9] disabled:opacity-60"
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

        <div className="mt-6 border-t border-[#E9EEFF] pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#2546F0]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
