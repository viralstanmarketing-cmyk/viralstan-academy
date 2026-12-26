"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  Eye,
  FileSpreadsheet,
  FilterX,
  Inbox,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  PhoneCall,
  RefreshCw,
  Search,
  StickyNote,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  getPublicApiUrl,
  type CourseRecord,
  type EnquiryRecord,
  type EnquiryStatusType,
} from "@/lib/api-types";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface EnquiriesManagerProps {
  enquiries: EnquiryRecord[];
  courses: CourseRecord[];
  statusFilter: "ALL" | EnquiryStatusType;
  onStatusFilterChange: (next: "ALL" | EnquiryStatusType) => void;
  onEnquiriesChange: (updater: (prev: EnquiryRecord[]) => EnquiryRecord[]) => void;
  onNotify: (message: string) => void;
}

const STATUS_BADGE: Record<EnquiryStatusType, string> = {
  NEW: "border-sky-200 bg-sky-50 text-sky-800",
  CONTACTED: "border-amber-200 bg-amber-50 text-amber-800",
  ENROLLED: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

const STATUS_SELECT_STYLE: Record<EnquiryStatusType, string> = {
  NEW: "border-sky-200 bg-sky-50 text-sky-800 focus:border-sky-400",
  CONTACTED: "border-amber-200 bg-amber-50 text-amber-800 focus:border-amber-400",
  ENROLLED: "border-emerald-200 bg-emerald-50 text-emerald-800 focus:border-emerald-400",
};

function buildStudentWhatsAppUrl(enquiry: EnquiryRecord): string | null {
  if (!enquiry.mobile) return null;
  const digits = enquiry.mobile.replace(/\D/g, "");
  if (!digits) return null;
  let normalized = digits;
  if (digits.length === 10) {
    normalized = `91${digits}`;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    normalized = `91${digits.slice(1)}`;
  }
  const message = encodeURIComponent(
    `Hi ${enquiry.name}, following up from Viralstan Academy regarding your enquiry for ${enquiry.courseName}.`,
  );
  return `https://wa.me/${normalized}?text=${message}`;
}

function escapeCsvCell(value: string | null | undefined): string {
  const str = value ?? "";
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDateParts(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return { dateText: "—", timeText: "" };
  }
  return {
    dateText: date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    timeText: date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export function EnquiriesManager({
  enquiries,
  courses,
  statusFilter,
  onStatusFilterChange,
  onEnquiriesChange,
  onNotify,
}: EnquiriesManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [perPage, setPerPage] = useState<10 | 25 | 50>(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  // Side drawer state
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [drawerStatus, setDrawerStatus] = useState<EnquiryStatusType>("NEW");
  const [drawerNotes, setDrawerNotes] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Quick notes modal state
  const [notesTarget, setNotesTarget] = useState<EnquiryRecord | null>(null);
  const [notesModalDraft, setNotesModalDraft] = useState("");
  const [notesModalError, setNotesModalError] = useState<string | null>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<EnquiryRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const selectedEnquiry = useMemo(
    () => (selectedEnquiryId ? enquiries.find((e) => e.id === selectedEnquiryId) ?? null : null),
    [enquiries, selectedEnquiryId],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (deleteTarget && !isDeleting) {
        setDeleteTarget(null);
      } else if (notesTarget && savingId !== notesTarget.id) {
        setNotesTarget(null);
      } else if (selectedEnquiryId) {
        setSelectedEnquiryId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deleteTarget, isDeleting, notesTarget, savingId, selectedEnquiryId]);

  const counts = useMemo(
    () => ({
      ALL: enquiries.length,
      NEW: enquiries.filter((e) => e.status === "NEW").length,
      CONTACTED: enquiries.filter((e) => e.status === "CONTACTED").length,
      ENROLLED: enquiries.filter((e) => e.status === "ENROLLED").length,
    }),
    [enquiries],
  );

  const courseOptions = useMemo(() => {
    const set = new Set<string>();
    for (const c of courses) {
      if (c.title.trim()) set.add(c.title.trim());
    }
    for (const e of enquiries) {
      if (e.courseName.trim()) set.add(e.courseName.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [courses, enquiries]);

  const hasActiveFilters =
    statusFilter !== "ALL" ||
    searchQuery.trim() !== "" ||
    courseFilter !== "ALL" ||
    fromDate !== "" ||
    toDate !== "";

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const fromMs = fromDate ? new Date(`${fromDate}T00:00:00`).getTime() : null;
    const toMs = toDate ? new Date(`${toDate}T23:59:59.999`).getTime() : null;

    return enquiries.filter((e) => {
      if (statusFilter !== "ALL" && e.status !== statusFilter) return false;
      if (courseFilter !== "ALL" && e.courseName !== courseFilter) return false;

      if (fromMs !== null || toMs !== null) {
        const createdMs = new Date(e.createdAt).getTime();
        if (Number.isNaN(createdMs)) return false;
        if (fromMs !== null && createdMs < fromMs) return false;
        if (toMs !== null && createdMs > toMs) return false;
      }

      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        (e.email ?? "").toLowerCase().includes(q) ||
        (e.mobile ?? "").toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.courseName.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, courseFilter, fromDate, toDate, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredEnquiries.length / perPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedEnquiries = useMemo(() => {
    const start = (safePage - 1) * perPage;
    return filteredEnquiries.slice(start, start + perPage);
  }, [filteredEnquiries, safePage, perPage]);

  const pageRangeStart = filteredEnquiries.length === 0 ? 0 : (safePage - 1) * perPage + 1;
  const pageRangeEnd = Math.min(safePage * perPage, filteredEnquiries.length);

  function clearFilters() {
    onStatusFilterChange("ALL");
    setSearchQuery("");
    setCourseFilter("ALL");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  }

  async function refreshEnquiries() {
    setIsRefreshing(true);
    setErrorBanner(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries`, {
        credentials: "include",
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (!res.ok || !data.enquiries) {
        const msg = data.error || "Unable to refresh enquiries.";
        setErrorBanner(msg);
        onNotify(msg);
        return;
      }
      onEnquiriesChange(() => data.enquiries!);
      onNotify("Enquiries refreshed.");
    } catch {
      const msg = "Network error while loading enquiries.";
      setErrorBanner(msg);
      onNotify(msg);
    } finally {
      setIsRefreshing(false);
    }
  }

  async function patchEnquiry(
    id: string,
    payload: { status?: EnquiryStatusType; notes?: string | null },
  ): Promise<EnquiryRecord | null> {
    setSavingId(id);
    setErrorBanner(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        const msg = data.error || "Failed to update enquiry.";
        setErrorBanner(msg);
        onNotify(msg);
        return null;
      }
      onEnquiriesChange((prev) => prev.map((e) => (e.id === id ? data.enquiry! : e)));
      return data.enquiry;
    } catch {
      const msg = "Network error while updating enquiry.";
      setErrorBanner(msg);
      onNotify(msg);
      return null;
    } finally {
      setSavingId(null);
    }
  }

  async function handleStatusChange(enquiry: EnquiryRecord, nextStatus: EnquiryStatusType) {
    if (enquiry.status === nextStatus) return;
    const updated = await patchEnquiry(enquiry.id, { status: nextStatus });
    if (updated) {
      if (selectedEnquiryId === enquiry.id) {
        setDrawerStatus(updated.status);
      }
      onNotify(`Status updated to ${nextStatus}.`);
    }
  }

  function openDetailsDrawer(enquiry: EnquiryRecord) {
    setSelectedEnquiryId(enquiry.id);
    setDrawerStatus(enquiry.status);
    setDrawerNotes(enquiry.notes ?? "");
  }

  async function handleSaveDrawer(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEnquiry) return;
    const updated = await patchEnquiry(selectedEnquiry.id, {
      status: drawerStatus,
      notes: drawerNotes,
    });
    if (updated) {
      onNotify("Follow-up details saved.");
    }
  }

  function openNotesModal(enquiry: EnquiryRecord) {
    setNotesTarget(enquiry);
    setNotesModalDraft(enquiry.notes ?? "");
    setNotesModalError(null);
  }

  async function handleSaveNotesModal(e: React.FormEvent) {
    e.preventDefault();
    if (!notesTarget) return;
    setNotesModalError(null);
    const updated = await patchEnquiry(notesTarget.id, { notes: notesModalDraft });
    if (!updated) {
      setNotesModalError("Unable to save staff note. Please try again.");
      return;
    }
    if (selectedEnquiryId === notesTarget.id) {
      setDrawerNotes(updated.notes ?? "");
    }
    setNotesTarget(null);
    onNotify("Staff note saved.");
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries/${deleteTarget.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setDeleteError(data.error || "Unable to delete enquiry.");
        return;
      }
      onEnquiriesChange((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      if (selectedEnquiryId === deleteTarget.id) {
        setSelectedEnquiryId(null);
      }
      setDeleteTarget(null);
      onNotify("Enquiry deleted.");
    } catch {
      setDeleteError("Network error while deleting enquiry.");
    } finally {
      setIsDeleting(false);
    }
  }

  function handleExportCsv() {
    if (filteredEnquiries.length === 0) return;

    const headers = [
      "ID",
      "Student Name",
      "Email",
      "Mobile",
      "City",
      "Interested Course",
      "Message",
      "Status",
      "Staff Notes",
      "Source Page",
      "Submitted At",
      "Last Updated",
    ];

    const rows = filteredEnquiries.map((e) => [
      e.id,
      e.name,
      e.email ?? "",
      e.mobile,
      e.city,
      e.courseName,
      e.message ?? "",
      e.status,
      e.notes ?? "",
      e.sourcePage ?? "",
      new Date(e.createdAt).toLocaleString("en-IN"),
      new Date(e.updatedAt).toLocaleString("en-IN"),
    ]);

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `viralstan-enquiries-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(`Exported ${filteredEnquiries.length} enquiries to CSV.`);
  }

  async function copyMobile(mobile: string, id: string) {
    try {
      await navigator.clipboard.writeText(mobile);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      onNotify("Could not copy number.");
    }
  }

  const pageNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push("...");
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  }, [safePage, totalPages]);

  return (
    <div className="space-y-5">
      {/* Four Statistics Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total Enquiries",
            value: counts.ALL,
            icon: Users,
            tone: "bg-[#E9EEFF] text-[#2546F0]",
            filter: "ALL" as const,
          },
          {
            label: "New",
            value: counts.NEW,
            icon: Clock,
            tone: "bg-sky-50 text-sky-600",
            filter: "NEW" as const,
          },
          {
            label: "Contacted",
            value: counts.CONTACTED,
            icon: PhoneCall,
            tone: "bg-amber-50 text-amber-600",
            filter: "CONTACTED" as const,
          },
          {
            label: "Enrolled",
            value: counts.ENROLLED,
            icon: CheckCircle2,
            tone: "bg-emerald-50 text-emerald-600",
            filter: "ENROLLED" as const,
          },
        ].map((stat) => {
          const isActive = statusFilter === stat.filter;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => {
                onStatusFilterChange(stat.filter);
                setCurrentPage(1);
              }}
              className={`flex items-center justify-between gap-3 rounded-2xl border bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition ${
                isActive
                  ? "border-[#2546F0]/45 ring-2 ring-[#2546F0]/10"
                  : "border-[#E2E8F0] hover:border-[#CBD5E1]"
              }`}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  {stat.label}
                </p>
                <p className="mt-1.5 font-display text-3xl font-bold leading-none text-[#0F172A]">
                  {stat.value}
                </p>
              </div>
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${stat.tone}`}>
                <stat.icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter & Export Toolbar */}
      <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
            {(
              [
                { id: "ALL", label: "All" },
                { id: "NEW", label: "New" },
                { id: "CONTACTED", label: "Contacted" },
                { id: "ENROLLED", label: "Enrolled" },
              ] as const
            ).map((item) => {
              const active = statusFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onStatusFilterChange(item.id);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2546F0] text-white shadow-sm shadow-[#2546F0]/25"
                      : "bg-[#F4F6FF] text-[#334155] hover:bg-[#E9EEFF]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-white text-[#475569]"
                    }`}
                  >
                    {counts[item.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Refresh & Export */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={refreshEnquiries}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-[#2546F0]" : ""}`}
                aria-hidden="true"
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredEnquiries.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export CSV ({filteredEnquiries.length})
            </button>
          </div>
        </div>

        {/* Search, Course, Date Range & Clear Filters */}
        <div className="grid gap-2.5 border-t border-[#F1F5F9] pt-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search enquiries"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search name, email, mobile, city or course..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-8 text-xs font-medium text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2546F0]/10"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#94A3B8] hover:text-[#0F172A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="lg:col-span-3">
            <select
              aria-label="Filter by interested course"
              value={courseFilter}
              onChange={(e) => {
                setCourseFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
            >
              <option value="ALL">All Courses</option>
              {courseOptions.map((courseName) => (
                <option key={courseName} value={courseName}>
                  {courseName}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 lg:col-span-2">
            <label htmlFor="enq-from-date" className="shrink-0 text-[11px] font-semibold text-[#64748B]">
              From
            </label>
            <input
              id="enq-from-date"
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(e) => {
                setFromDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 lg:col-span-2">
            <label htmlFor="enq-to-date" className="shrink-0 text-[11px] font-semibold text-[#64748B]">
              To
            </label>
            <input
              id="enq-to-date"
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(e) => {
                setToDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end lg:col-span-1">
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              title="Clear all filters"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="lg:hidden xl:inline">Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error State Banner */}
      {errorBanner && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span className="font-medium">{errorBanner}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refreshEnquiries}
              className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-100"
            >
              Retry
            </button>
            <button
              type="button"
              onClick={() => setErrorBanner(null)}
              aria-label="Dismiss error"
              className="rounded-lg p-1 text-rose-500 hover:bg-rose-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Data Table Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {isRefreshing ? (
          <div className="divide-y divide-[#F1F5F9] p-4" aria-busy="true" aria-label="Loading enquiries">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 animate-pulse rounded-full bg-slate-200" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-32 animate-pulse rounded bg-slate-200" />
                    <div className="h-3 w-44 animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
                <div className="hidden h-3.5 w-24 animate-pulse rounded bg-slate-100 sm:block" />
                <div className="hidden h-3.5 w-28 animate-pulse rounded bg-slate-100 md:block" />
                <div className="h-7 w-24 animate-pulse rounded-lg bg-slate-100" />
              </div>
            ))}
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#F4F6FF] text-[#2546F0]">
              {enquiries.length === 0 ? (
                <Inbox className="h-6 w-6" aria-hidden="true" />
              ) : (
                <FileSpreadsheet className="h-6 w-6" aria-hidden="true" />
              )}
            </span>
            <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
              {enquiries.length === 0
                ? "No student enquiries yet"
                : "No enquiries match your filters"}
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#64748B]">
              {enquiries.length === 0
                ? "Student enquiries submitted through the website forms will appear here automatically."
                : "Try adjusting your search query, status, course, or date range to view matching enquiries."}
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2546F0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A35C9]"
                >
                  <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear Filters
                </button>
              )}
              <button
                type="button"
                onClick={refreshEnquiries}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Refresh
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Sticky-Header Data Table */}
            <div className="hidden max-h-[65vh] overflow-auto md:block">
              <table className="w-full min-w-[1060px] border-collapse text-left text-xs">
                <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-3 py-3">Mobile</th>
                    <th className="px-3 py-3">City</th>
                    <th className="px-3 py-3">Interested Course</th>
                    <th className="px-3 py-3">Message Preview</th>
                    <th className="px-3 py-3">Submitted</th>
                    <th className="px-3 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {paginatedEnquiries.map((enq) => {
                    const { dateText, timeText } = formatDateParts(enq.createdAt);
                    const isRowSaving = savingId === enq.id;
                    const initial = enq.name.trim().charAt(0).toUpperCase() || "S";
                    const whatsappUrl = buildStudentWhatsAppUrl(enq);
                    return (
                      <tr
                        key={enq.id}
                        className="group transition-colors hover:bg-[#F8FAFF]"
                      >
                        {/* Student Name & Email */}
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E9EEFF] font-display text-xs font-bold text-[#2546F0]">
                              {initial}
                            </span>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => openDetailsDrawer(enq)}
                                className="max-w-[11.5rem] truncate text-left text-[13px] font-semibold text-[#0F172A] hover:text-[#2546F0]"
                              >
                                {enq.name}
                              </button>
                              <p className="max-w-[12.5rem] truncate text-[11px] text-[#64748B]">
                                {enq.email || "No email provided"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Mobile Number */}
                        <td className="whitespace-nowrap px-3 py-3 tabular-nums">
                          {enq.mobile ? (
                            <div className="flex items-center gap-1.5">
                              <a
                                href={`tel:${enq.mobile.replace(/[^+\d]/g, "")}`}
                                className="font-semibold text-[#0F172A] hover:text-[#2546F0]"
                              >
                                {enq.mobile}
                              </a>
                              <button
                                type="button"
                                onClick={() => copyMobile(enq.mobile!, enq.id)}
                                title="Copy mobile number"
                                aria-label={`Copy ${enq.name}'s mobile number`}
                                className="rounded p-1 text-[#94A3B8] opacity-0 transition hover:bg-[#E9EEFF] hover:text-[#2546F0] group-hover:opacity-100 focus:opacity-100"
                              >
                                {copiedId === enq.id ? (
                                  <Check className="h-3 w-3 text-emerald-600" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] italic text-[#94A3B8]">Not provided</span>
                          )}
                        </td>

                        {/* City */}
                        <td className="whitespace-nowrap px-3 py-3 font-medium text-[#334155]">
                          {enq.city}
                        </td>

                        {/* Interested Course */}
                        <td className="px-3 py-3">
                          <span
                            title={enq.courseName}
                            className="inline-block max-w-[11.5rem] truncate rounded-full bg-[#E9EEFF]/80 px-2.5 py-1 text-[11px] font-semibold text-[#2546F0]"
                          >
                            {enq.courseName}
                          </span>
                        </td>
                        {/* Message Preview */}
                        <td className="px-3 py-3">
                          <div className="max-w-[13rem]">
                            {enq.message ? (
                              <p
                                title={enq.message}
                                className="line-clamp-2 text-[12px] leading-snug text-[#475569]"
                              >
                                {enq.message}
                              </p>
                            ) : (
                              <span className="text-[11px] italic text-[#94A3B8]">No message</span>
                            )}
                            {enq.notes && (
                              <button
                                type="button"
                                onClick={() => openNotesModal(enq)}
                                className="mt-1 inline-flex items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 hover:bg-amber-100"
                              >
                                <StickyNote className="h-2.5 w-2.5" aria-hidden="true" />
                                Note added
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Submitted Date */}
                        <td className="whitespace-nowrap px-3 py-3 tabular-nums">
                          <p className="font-medium text-[#0F172A]">{dateText}</p>
                          <p className="text-[11px] text-[#64748B]">{timeText}</p>
                        </td>

                        {/* Status Dropdown */}
                        <td className="whitespace-nowrap px-3 py-3">
                          <div className="inline-flex items-center gap-1.5">
                            <select
                              aria-label={`Status for ${enq.name}`}
                              value={enq.status}
                              disabled={isRowSaving}
                              onChange={(e) =>
                                handleStatusChange(enq, e.target.value as EnquiryStatusType)
                              }
                              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition focus:outline-none disabled:cursor-wait disabled:opacity-60 ${STATUS_SELECT_STYLE[enq.status]}`}
                            >
                              <option value="NEW">NEW</option>
                              <option value="CONTACTED">CONTACTED</option>
                              <option value="ENROLLED">ENROLLED</option>
                            </select>
                            {isRowSaving && (
                              <Loader2
                                className="h-3.5 w-3.5 animate-spin text-[#2546F0]"
                                aria-label="Saving"
                              />
                            )}
                          </div>
                        </td>

                        {/* Row Actions */}
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              title="View full enquiry details"
                              aria-label={`View details for ${enq.name}`}
                              onClick={() => openDetailsDrawer(enq)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            {enq.mobile ? (
                              <a
                                href={`tel:${enq.mobile.replace(/[^+\d]/g, "")}`}
                                title={`Call ${enq.mobile}`}
                                aria-label={`Call ${enq.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                              >
                                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                disabled
                                title="No mobile number provided"
                                aria-label={`Call unavailable for ${enq.name}`}
                                className="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-[#E2E8F0] bg-slate-50 text-slate-300"
                              >
                                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}

                            {whatsappUrl ? (
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="WhatsApp follow-up"
                                aria-label={`WhatsApp follow-up with ${enq.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                disabled
                                title="No WhatsApp number provided"
                                aria-label={`WhatsApp unavailable for ${enq.name}`}
                                className="inline-flex h-8 w-8 cursor-not-allowed items-center justify-center rounded-lg border border-[#E2E8F0] bg-slate-50 text-slate-300"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                              </button>
                            )}

                            <button
                              type="button"
                              title="Edit staff follow-up notes"
                              aria-label={`Edit staff notes for ${enq.name}`}
                              onClick={() => openNotesModal(enq)}
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                                enq.notes
                                  ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                  : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                              }`}
                            >
                              <StickyNote className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              title="Delete enquiry"
                              aria-label={`Delete enquiry from ${enq.name}`}
                              onClick={() => {
                                setDeleteTarget(enq);
                                setDeleteError(null);
                              }}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-100 bg-rose-50 text-rose-600 transition hover:bg-rose-600 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Compact Mobile Card Layout */}
            <div className="divide-y divide-[#EEF2F7] md:hidden">
              {paginatedEnquiries.map((enq) => {
                const { dateText, timeText } = formatDateParts(enq.createdAt);
                const isRowSaving = savingId === enq.id;
                const whatsappUrl = buildStudentWhatsAppUrl(enq);
                return (
                  <div key={enq.id} className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => openDetailsDrawer(enq)}
                          className="truncate text-left font-display text-sm font-bold text-[#0F172A] hover:text-[#2546F0]"
                        >
                          {enq.name}
                        </button>
                        <p className="truncate text-xs text-[#64748B]">
                          {enq.email || "No email provided"}
                        </p>
                      </div>

                      <select
                        aria-label={`Status for ${enq.name}`}
                        value={enq.status}
                        disabled={isRowSaving}
                        onChange={(e) =>
                          handleStatusChange(enq, e.target.value as EnquiryStatusType)
                        }
                        className={`shrink-0 rounded-lg border px-2 py-1 text-[11px] font-bold ${STATUS_SELECT_STYLE[enq.status]}`}
                      >
                        <option value="NEW">NEW</option>
                        <option value="CONTACTED">CONTACTED</option>
                        <option value="ENROLLED">ENROLLED</option>
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#334155]">
                      <span className="font-semibold text-[#0F172A]">
                        {enq.mobile || "No mobile"}
                      </span>
                      <span>{enq.city}</span>
                      <span className="text-[#64748B]">
                        {dateText} {timeText}
                      </span>
                    </div>

                    <div>
                      <span className="inline-block rounded-full bg-[#E9EEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2546F0]">
                        {enq.courseName}
                      </span>
                    </div>

                    {enq.message && (
                      <p className="line-clamp-2 rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs text-[#475569]">
                        {enq.message}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1.5">
                        {enq.mobile ? (
                          <a
                            href={`tel:${enq.mobile.replace(/[^+\d]/g, "")}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                          >
                            <PhoneCall className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                            Call
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title="No mobile number provided"
                            className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-400"
                          >
                            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                            Call
                          </button>
                        )}
                        {whatsappUrl ? (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            WhatsApp
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            title="No WhatsApp number provided"
                            className="inline-flex cursor-not-allowed items-center gap-1 rounded-lg border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-400"
                          >
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            WhatsApp
                          </button>
                        )}
                        {!enq.mobile && enq.email && (
                          <a
                            href={`mailto:${enq.email}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                            Email
                          </a>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openDetailsDrawer(enq)}
                          aria-label={`View ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openNotesModal(enq)}
                          aria-label={`Notes for ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155]"
                        >
                          <StickyNote className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteTarget(enq);
                            setDeleteError(null);
                          }}
                          aria-label={`Delete ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-100 bg-rose-50 text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Pagination Footer */}
        <div className="flex flex-col gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
            <span>
              Showing <strong className="text-[#0F172A]">{pageRangeStart}</strong>–
              <strong className="text-[#0F172A]">{pageRangeEnd}</strong> of{" "}
              <strong className="text-[#0F172A]">{filteredEnquiries.length}</strong> enquiries
            </span>
            <label className="inline-flex items-center gap-1.5">
              <span>Rows:</span>
              <select
                aria-label="Records per page"
                value={perPage}
                onChange={(e) => {
                  setPerPage(Number(e.target.value) as 10 | 25 | 50);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 text-xs font-semibold text-[#0F172A] focus:border-[#2546F0] focus:outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {pageNumbers.map((item, idx) =>
              item === "..." ? (
                <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-[#94A3B8]">
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentPage(item)}
                  aria-current={safePage === item ? "page" : undefined}
                  className={`inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                    safePage === item
                      ? "bg-[#2546F0] text-white shadow-xs"
                      : "border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                  }`}
                >
                  {item}
                </button>
              ),
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ENQUIRY DETAILS SIDE DRAWER */}
      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enquiry details for ${selectedEnquiry.name}`}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-[2px]"
          onMouseDown={(e) => e.target === e.currentTarget && setSelectedEnquiryId(null)}
        >
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2546F0] to-[#7c3aed] font-display text-base font-bold text-white">
                  {selectedEnquiry.name.trim().charAt(0).toUpperCase() || "S"}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-display text-lg font-bold text-[#0F172A]">
                      {selectedEnquiry.name}
                    </h2>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[selectedEnquiry.status]}`}
                    >
                      {selectedEnquiry.status}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    ID: {selectedEnquiry.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiryId(null)}
                aria-label="Close enquiry details"
                className="rounded-full p-2 text-slate-400 hover:bg-[#F1F5F9] hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Quick Contact Actions */}
              <div className="flex flex-wrap gap-2">
                {selectedEnquiry.mobile ? (
                  <a
                    href={`tel:${selectedEnquiry.mobile.replace(/[^+\d]/g, "")}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2546F0] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1A35C9]"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Call Student
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="No mobile number provided"
                    className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-400"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    Call Student
                  </button>
                )}
                {buildStudentWhatsAppUrl(selectedEnquiry) ? (
                  <a
                    href={buildStudentWhatsAppUrl(selectedEnquiry)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="No WhatsApp number provided"
                    className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-400"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </button>
                )}
                {selectedEnquiry.email && (
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                )}
              </div>

              {/* Lead Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs">
                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">Mobile</p>
                  {selectedEnquiry.mobile ? (
                    <div className="mt-1 flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      <span>{selectedEnquiry.mobile}</span>
                      <button
                        type="button"
                        onClick={() => copyMobile(selectedEnquiry.mobile!, selectedEnquiry.id)}
                        className="rounded p-0.5 text-[#64748B] hover:text-[#2546F0]"
                        title="Copy mobile"
                      >
                        {copiedId === selectedEnquiry.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1 italic text-[#94A3B8]">Not provided</p>
                  )}
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">Email</p>
                  <p className="mt-1 break-all font-medium text-[#0F172A]">
                    {selectedEnquiry.email || "—"}
                  </p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">City</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium text-[#0F172A]">
                    <MapPin className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                    {selectedEnquiry.city}
                  </p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                    Source Page
                  </p>
                  <p className="mt-1 truncate font-medium text-[#0F172A]">
                    {selectedEnquiry.sourcePage || "/"}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">
                    Interested Course
                  </p>
                  <p className="mt-1 font-semibold text-[#2546F0]">
                    {selectedEnquiry.courseName}
                  </p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">Submitted</p>
                  <p className="mt-1 inline-flex items-center gap-1 font-medium text-[#0F172A]">
                    <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {new Date(selectedEnquiry.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="font-semibold uppercase tracking-wider text-[#64748B]">Updated</p>
                  <p className="mt-1 font-medium text-[#0F172A]">
                    {new Date(selectedEnquiry.updatedAt).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              {/* Student Message */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <MessageSquareText className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                  Student Message
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#334155]">
                  {selectedEnquiry.message || "No additional message submitted."}
                </p>
              </div>

              {/* CRM Status & Staff Notes Form */}
              <form
                onSubmit={handleSaveDrawer}
                className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFF] p-4"
              >
                <div>
                  <label
                    htmlFor="drawer-status"
                    className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#475569]"
                  >
                    Enquiry Status
                  </label>
                  <select
                    id="drawer-status"
                    value={drawerStatus}
                    onChange={(e) => setDrawerStatus(e.target.value as EnquiryStatusType)}
                    className="w-full rounded-xl border border-[#D8E0FB] bg-white px-3 py-2 text-sm font-semibold text-[#0F172A] focus:border-[#2546F0] focus:outline-none"
                  >
                    <option value="NEW">NEW</option>
                    <option value="CONTACTED">CONTACTED</option>
                    <option value="ENROLLED">ENROLLED</option>
                  </select>
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label
                      htmlFor="drawer-notes"
                      className="text-xs font-bold uppercase tracking-wider text-[#475569]"
                    >
                      Staff Follow-Up Notes
                    </label>
                    <span className="text-[11px] text-[#64748B]">
                      {drawerNotes.length}/1000
                    </span>
                  </div>
                  <textarea
                    id="drawer-notes"
                    rows={4}
                    maxLength={1000}
                    value={drawerNotes}
                    onChange={(e) => setDrawerNotes(e.target.value)}
                    placeholder="Record call outcome, preferred batch timing, fee discussion, or next follow-up date..."
                    className="w-full rounded-xl border border-[#D8E0FB] bg-white px-3 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2546F0] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingId === selectedEnquiry.id}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                >
                  {savingId === selectedEnquiry.id && (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  Save Follow-Up Changes
                </button>
              </form>
            </div>

            {/* Drawer Footer */}
            <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  setDeleteTarget(selectedEnquiry);
                  setDeleteError(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete Enquiry
              </button>
              <button
                type="button"
                onClick={() => setSelectedEnquiryId(null)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUICK STAFF NOTES MODAL */}
      {notesTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit staff notes for ${notesTarget.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(e) =>
            e.target === e.currentTarget && savingId !== notesTarget.id && setNotesTarget(null)
          }
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#EEF2F7] pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Staff Follow-Up Notes
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {notesTarget.name} • {notesTarget.courseName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotesTarget(null)}
                aria-label="Close notes dialog"
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveNotesModal} className="mt-4 space-y-3">
              <textarea
                rows={4}
                maxLength={1000}
                autoFocus
                value={notesModalDraft}
                onChange={(e) => setNotesModalDraft(e.target.value)}
                placeholder="Add follow-up remarks, callback schedule, or counsellor notes..."
                className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2546F0] focus:outline-none"
              />
              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Leave blank and save to clear note.</span>
                <span>{notesModalDraft.length}/1000</span>
              </div>

              {notesModalError && (
                <p role="alert" className="text-xs font-semibold text-rose-600">
                  {notesModalError}
                </p>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={savingId === notesTarget.id}
                  onClick={() => setNotesTarget(null)}
                  className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === notesTarget.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2546F0] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1A35C9] disabled:opacity-60"
                >
                  {savingId === notesTarget.id && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  )}
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE ENQUIRY CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete enquiry"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(e) =>
            e.target === e.currentTarget && !isDeleting && setDeleteTarget(null)
          }
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Delete Student Enquiry?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Are you sure you want to permanently delete the enquiry from{" "}
                  <strong className="text-[#0F172A]">{deleteTarget.name}</strong> (
                  {deleteTarget.mobile || deleteTarget.email || "No contact"}) for{" "}
                  <strong className="text-[#0F172A]">{deleteTarget.courseName}</strong>? This
                  action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                aria-label="Close delete confirmation"
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {deleteError && (
              <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">
                {deleteError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
              >
                {isDeleting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
