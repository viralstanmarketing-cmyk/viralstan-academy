"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { getPublicApiUrl } from "@/lib/api-types";
import { getWhatsAppUrl } from "@/lib/site-config";

export interface CourseOption {
  id: string;
  title: string;
}

interface EnquiryFormProps {
  courses: CourseOption[];
  defaultCourseId?: string;
  defaultCourseName?: string;
  sourcePage?: string;
  compact?: boolean;
}

export function EnquiryForm({
  courses,
  defaultCourseId = "",
  defaultCourseName = "",
  sourcePage = "/",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(
    defaultCourseId || (defaultCourseName ? "__custom__" : ""),
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const startedAtRef = useRef<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedCourse, setSubmittedCourse] = useState<string | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const resolvedCourse = (() => {
    if (selectedCourse && selectedCourse !== "__general__" && selectedCourse !== "__custom__") {
      const match = courses.find((c) => c.id === selectedCourse);
      if (match) return { id: match.id, name: match.title };
    }
    if (defaultCourseName && selectedCourse === "__custom__") {
      return { id: defaultCourseId || "", name: defaultCourseName };
    }
    return { id: "", name: "General Course Counselling" };
  })();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`${getPublicApiUrl()}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobile,
          email,
          city,
          courseId: resolvedCourse.id,
          courseName: resolvedCourse.name,
          message,
          sourcePage,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        error?: string;
        enquiry?: { courseName: string };
      };

      if (!res.ok) {
        setError(payload.error || "Please check your details and try again.");
        return;
      }

      setSubmittedCourse(payload.enquiry?.courseName || resolvedCourse.name);
      setName("");
      setMobile("");
      setEmail("");
      setCity("");
      setMessage("");
    } catch {
      setError("Network error while sending enquiry. Please try WhatsApp or call us.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedCourse) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Enquiry Received
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
              Thank you for enquiring about{" "}
              <span className="font-semibold text-[#0F172A]">{submittedCourse}</span>. Our
              admissions team will reach out shortly with batch timings, syllabus, and fee details.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hi Viralstan Academy, I just submitted an enquiry for ${submittedCourse}. Please share the next batch details.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCourse(null);
                  startedAtRef.current = Date.now();
                }}
                className="rounded-full border border-[#D8E0FB] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F4F6FF]"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${sourcePage}`}>Leave this field blank</label>
        <input
          id={`website-${sourcePage}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`enquiry-name-${sourcePage}`}
            className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
          >
            Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id={`enquiry-name-${sourcePage}`}
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Sharma"
            className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`enquiry-mobile-${sourcePage}`}
            className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
          >
            Mobile / WhatsApp Number <span className="text-rose-600">*</span>
          </label>
          <input
            id={`enquiry-mobile-${sourcePage}`}
            name="mobile"
            type="tel"
            required
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`enquiry-email-${sourcePage}`}
            className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
          >
            Email <span className="text-xs font-normal text-[#475569]">(Optional)</span>
          </label>
          <input
            id={`enquiry-email-${sourcePage}`}
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`enquiry-city-${sourcePage}`}
            className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
          >
            City <span className="text-rose-600">*</span>
          </label>
          <input
            id={`enquiry-city-${sourcePage}`}
            name="city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Mohali, Chandigarh, Delhi"
            className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`enquiry-course-${sourcePage}`}
          className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
        >
          Course Interested In <span className="text-rose-600">*</span>
        </label>
        <select
          id={`enquiry-course-${sourcePage}`}
          name="course"
          required
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
        >
          <option value="" disabled>
            Select a course or track
          </option>
          {defaultCourseName && !defaultCourseId && (
            <option value="__custom__">{defaultCourseName}</option>
          )}
          <option value="__general__">General Course Counselling (Help me choose)</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      {!compact && (
        <div>
          <label
            htmlFor={`enquiry-message-${sourcePage}`}
            className="mb-1.5 block text-sm font-semibold text-[#0F172A]"
          >
            Preferred Mode or Question{" "}
            <span className="text-xs font-normal text-[#475569]">(Optional)</span>
          </label>
          <textarea
            id={`enquiry-message-${sourcePage}`}
            name="message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share if you prefer online live or classroom batches, or any question about fees and timings."
            className="w-full rounded-xl border border-[#D8E0FB] bg-[#F4F6FF]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2546F0] focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2546F0] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-[#2546F0]/25 transition hover:bg-[#1A35C9] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Request Syllabus &amp; Fee Details
            </>
          )}
        </button>

        <a
          href={getWhatsAppUrl(
            `Hi Viralstan Academy, I am interested in ${resolvedCourse.name}. Could you share batch timings and fee details?`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8E0FB] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-emerald-500/40 hover:text-emerald-700"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          Ask on WhatsApp
        </a>
      </div>
    </form>
  );
}
