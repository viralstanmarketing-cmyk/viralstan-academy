"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, Loader2, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { getPublicApiUrl } from "@/lib/api-types";
import type { CourseOption } from "@/components/EnquiryForm";
import { getWhatsAppUrl } from "@/lib/site-config";

const statusOptions = [
  "School student",
  "College student",
  "Job seeker",
  "Working professional",
  "Freelancer",
  "Business owner",
  "Homemaker",
];

const goalOptions = ["Get a job", "Freelancing", "Side income", "Start / grow my business", "Upskill in my current job"];
const modeOptions = ["Online live", "Mohali classroom", "Not sure yet"];
const timeOptions = ["Morning (9–12)", "Afternoon (12–4)", "Evening (4–8)", "Anytime"];

const inputBase =
  "w-full rounded-lg border border-[#D8E0FB] bg-[#F4F6FF]/60 py-3 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none";

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold text-[#0F172A]">
      {children} {required && <span className="text-rose-500">*</span>}
    </label>
  );
}

export function CallbackForm({ courses, sourcePage = "/" }: { courses: CourseOption[]; sourcePage?: string }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [status, setStatus] = useState("");
  const [city, setCity] = useState("");
  const [courseId, setCourseId] = useState("");
  const [goal, setGoal] = useState("");
  const [mode, setMode] = useState("");
  const [callTime, setCallTime] = useState("");
  const [knowledge, setKnowledge] = useState("");
  const [query, setQuery] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const startedAt = useRef<number>(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const course = courses.find((c) => c.id === courseId);
    const message = [
      status && `Currently: ${status}`,
      goal && `Goal: ${goal}`,
      mode && `Mode: ${mode}`,
      callTime && `Best time to call: ${callTime}`,
      knowledge.trim() && `Knows so far: ${knowledge.trim()}`,
      query.trim() && `Query: ${query.trim()}`,
      "Requested: Callback",
    ]
      .filter(Boolean)
      .join(" | ");

    setSubmitting(true);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`.trim(),
          mobile: `+91${digits}`,
          email,
          city,
          courseId: course?.id ?? "",
          courseName: course?.title ?? "General Course Counselling",
          message,
          sourcePage,
          website,
          startedAt: startedAt.current,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(payload.error || "Please check your details and try again.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network error while sending your request. Please try WhatsApp or call us.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">Callback requested</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
              Thank you, {firstName}! Our admissions team will call you shortly with batch timings, syllabus and fee details.
            </p>
            <a
              href={getWhatsAppUrl("Hi Viralstan Academy, I just requested a callback. Please share the next batch details.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    );
  }

  const id = (s: string) => `cb-${s}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div>
        <Label htmlFor={id("first")} required>Enter your full legal name</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input id={id("first")} required value={firstName} onChange={(e) => setFirstName(e.target.value)} className={`${inputBase} pl-10`} autoComplete="given-name" />
            </div>
            <span className="mt-1 block text-xs text-slate-500">First Name</span>
          </div>
          <div>
            <input id={id("last")} required value={lastName} onChange={(e) => setLastName(e.target.value)} className={`${inputBase} pl-4`} autoComplete="family-name" aria-label="Last name" />
            <span className="mt-1 block text-xs text-slate-500">Last Name</span>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor={id("email")} required>Enter a valid email address to receive updates</Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input id={id("email")} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputBase} pl-10`} autoComplete="email" />
        </div>
      </div>

      <div>
        <Label htmlFor={id("mobile")} required>Enter your 10-digit mobile number</Label>
        <div className="flex">
          <span className="inline-flex items-center gap-2 rounded-l-lg border border-r-0 border-[#D8E0FB] bg-white px-3 text-sm font-bold text-[#0F172A]">
            <span aria-hidden="true">🇮🇳</span> +91
          </span>
          <div className="relative flex-1">
            <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id={id("mobile")}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              className={`${inputBase} rounded-l-none pl-10`}
              autoComplete="tel-national"
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor={id("status")} required>What are you doing right now?</Label>
        <div className="relative">
          <select id={id("status")} required value={status} onChange={(e) => setStatus(e.target.value)} className={`${inputBase} appearance-none pl-4`}>
            <option value="" disabled />
            {statusOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        </div>
      </div>

      <div>
        <Label htmlFor={id("city")} required>Which city or district in India are you from?</Label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input id={id("city")} required value={city} onChange={(e) => setCity(e.target.value)} className={`${inputBase} pl-10`} autoComplete="address-level2" />
        </div>
      </div>

      <div>
        <Label htmlFor={id("course")}>Which course are you interested in?</Label>
        <div className="relative">
          <select id={id("course")} value={courseId} onChange={(e) => setCourseId(e.target.value)} className={`${inputBase} appearance-none pl-4`}>
            <option value="">Not sure — help me choose</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        </div>
      </div>

      <div>
        <Label htmlFor={id("goal")} required>What is your main goal?</Label>
        <div className="relative">
          <select id={id("goal")} required value={goal} onChange={(e) => setGoal(e.target.value)} className={`${inputBase} appearance-none pl-4`}>
            <option value="" disabled />
            {goalOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={id("mode")}>Preferred mode</Label>
          <div className="relative">
            <select id={id("mode")} value={mode} onChange={(e) => setMode(e.target.value)} className={`${inputBase} appearance-none pl-4`}>
              <option value="" disabled />
              {modeOptions.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          </div>
        </div>
        <div>
          <Label htmlFor={id("time")}>Best time to call you</Label>
          <div className="relative">
            <select id={id("time")} value={callTime} onChange={(e) => setCallTime(e.target.value)} className={`${inputBase} appearance-none pl-4`}>
              <option value="" disabled />
              {timeOptions.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor={id("knowledge")}>What do you know about digital skills so far?</Label>
        <input id={id("knowledge")} value={knowledge} onChange={(e) => setKnowledge(e.target.value)} className={`${inputBase} pl-4`} />
      </div>

      <div>
        <Label htmlFor={id("query")}>What is your query regarding?</Label>
        <input id={id("query")} value={query} onChange={(e) => setQuery(e.target.value)} className={`${inputBase} pl-4`} />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="flex justify-center pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-w-56 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff2d75] to-[#8b5cf6] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#8b5cf6]/30 transition hover:brightness-110 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
            </>
          ) : (
            "Receive a Callback"
          )}
        </button>
      </div>
    </form>
  );
}
