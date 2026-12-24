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
  FilterX,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  NotebookPen,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  getPublicApiUrl,
  type CourseRecord,
  type EnquiryRecord,
  type EnquiryStatusType,
} from "@/lib/api-types";

interface EnquiriesManagerProps {
  enquiries: EnquiryRecord[];
  courses: CourseRecord[];
  onEnquiriesChange: (updater: (prev: EnquiryRecord[]) => EnquiryRecord[]) => void;
  onNotify: (message: string) => void;
}

type StatusFilter = "ALL" | EnquiryStatusType;
type PageSize = 10 | 25 | 50;

const STATUS_OPTIONS: { value: EnquiryStatusType; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "ENROLLED", label: "Enrolled" },
];

const STATUS_PILL_STYLES: Record<EnquiryStatusType, string> = {
  NEW: "border-sky-200 bg-sky-50 text-sky-800",
  CONTACTED: "border-amber-200 bg-amber-50 text-amber-800",
  ENROLLED: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

const STATUS_SELECT_STYLES: Record<EnquiryStatusType, string> = {
  NEW: "border-sky-200 bg-sky-50 text-sky-800 focus:border-sky-400",
  CONTACTED: "border-amber-200 bg-amber-50 text-amber-800 focus:border-amber-400",
  ENROLLED: "border-emerald-200 bg-emerald-50 text-emerald-800 focus:border-emerald-400",
};

const STATUS_DOT_STYLES: Record<EnquiryStatusType, string> = {
  NEW: "bg-sky-500",
  CONTACTED: "bg-amber-500",
  ENROLLED: "bg-emerald-500",
};

function formatStatusLabel(status: EnquiryStatusType): string {
  if (status === "NEW") return "New";
  if (status === "CONTACTED") return "Contacted";
  return "Enrolled";
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function normalizeTelHref(mobile: string): string {
  const cleaned = mobile.replace(/[^+\d]/g, "");
  return cleaned ? `tel:${cleaned}` : "#";
}

function buildStudentWhatsAppUrl(enquiry: EnquiryRecord): string {
  let digits = enquiry.mobile.replace(/\D/g, "");
  if (digits.length === 10) {
    digits = `91${digits}`;
  } else if (digits.length === 11 && digits.startsWith("0")) {
    digits = `91${digits.slice(1)}`;
  }
  const message = encodeURIComponent(
    `Hi ${enquiry.name}, following up from Viralstan Academy regarding your enquiry for ${enquiry.courseName}.`,
  );
  return digits ? `https://wa.me/${digits}?text=${message}` : "#";
}

function formatDateParts(iso: string): { date: string; time: string } {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return { date: "—", time: "" };
  }
  return {
    date: d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    time: d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

function escapeCsvCell(value: string | null | undefined): string {
  const str = (value ?? "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function getPaginationRange(currentPage: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);
  if (left > 2) pages.push("ellipsis");
  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }
  if (right < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

export function EnquiriesManager({
  enquiries,
  courses,
  onEnquiriesChange,
  onNotify,
}: EnquiriesManagerProps) {
  // Filter & pagination state
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSize>(10);

  // Loading & error states
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savingRowId, setSavingRowId] = useState<string | null>(null);

  // Detail drawer state
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [drawerStatus, setDrawerStatus] = useState<EnquiryStatusType>("NEW");
  const [drawerNotes, setDrawerNotes] = useState("");
  const [savingDrawer, setSavingDrawer] = useState(false);
  const [drawerError, setDrawerError] = useState<string | null>(null);
  const [copiedPhoneId, setCopiedPhoneId] = useState<string | null>(null);

  // Quick notes modal state
  const [notesTarget, setNotesTarget] = useState<EnquiryRecord | null>(null);
  const [notesInput, setNotesInput] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesError, setNotesError] = useState<string | null>(null);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<EnquiryRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const selectedEnquiry = useMemo(
    () => enquiries.find((e) => e.id === selectedEnquiryId) ?? null,
    [enquiries, selectedEnquiryId],
  );

  // Keyboard Escape handling for drawer and modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (deleteTarget && !deleting) {
        setDeleteTarget(null);
        setDeleteError(null);
        return;
      }
      if (notesTarget && !savingNotes) {
        setNotesTarget(null);
        setNotesError(null);
        return;
      }
      if (selectedEnquiryId && !savingDrawer) {
        setSelectedEnquiryId(null);
        setDrawerError(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [deleteTarget, deleting, notesTarget, savingNotes, selectedEnquiryId, savingDrawer]);

  const counts = useMemo(() => {
    let newCount = 0;
    let contactedCount = 0;
    let enrolledCount = 0;
    for (const item of enquiries) {
      if (item.status === "NEW") newCount += 1;
      else if (item.status === "CONTACTED") contactedCount += 1;
      else if (item.status === "ENROLLED") enrolledCount += 1;
    }
    return {
      all: enquiries.length,
      NEW: newCount,
      CONTACTED: contactedCount,
      ENROLLED: enrolledCount,
    };
  }, [enquiries]);

  const courseFilterOptions = useMemo(() => {
    const names = new Set<string>();
    for (const c of courses) {
      if (c.title.trim()) names.add(c.title.trim());
    }
    for (const e of enquiries) {
      if (e.courseName.trim()) names.add(e.courseName.trim());
    }
    return Array.from(names).sort((a, b) => a.localeCompare(b));
  }, [courses, enquiries]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const fromBoundary = fromDate ? new Date(`${fromDate}T00:00:00`).getTime() : null;
    const toBoundary = toDate ? new Date(`${toDate}T23:59:59.999`).getTime() : null;

    return enquiries.filter((enq) => {
      if (statusFilter !== "ALL" && enq.status !== statusFilter) return false;
      if (courseFilter !== "ALL" && enq.courseName !== courseFilter) return false;

      if (fromBoundary !== null || toBoundary !== null) {
        const createdTime = new Date(enq.createdAt).getTime();
        if (!Number.isNaN(createdTime)) {
          if (fromBoundary !== null && createdTime < fromBoundary) return false;
          if (toBoundary !== null && createdTime > toBoundary) return false;
        }
      }

      if (!q) return true;
      return (
        enq.name.toLowerCase().includes(q) ||
        (enq.email ?? "").toLowerCase().includes(q) ||
        enq.mobile.toLowerCase().includes(q) ||
        enq.city.toLowerCase().includes(q) ||
        enq.courseName.toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, courseFilter, fromDate, toDate, searchQuery]);

  const hasActiveFilters = Boolean(
    statusFilter !== "ALL" ||
      searchQuery.trim() ||
      courseFilter !== "ALL" ||
      fromDate ||
      toDate,
  );

  const totalPages = Math.max(1, Math.ceil(filteredEnquiries.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const paginatedEnquiries = filteredEnquiries.slice(startIndex, startIndex + pageSize);
  const showingFrom = filteredEnquiries.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + pageSize, filteredEnquiries.length);
  const paginationItems = getPaginationRange(safePage, totalPages);

  function clearAllFilters() {
    setStatusFilter("ALL");
    setSearchQuery("");
    setCourseFilter("ALL");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  }

  async function refreshEnquiries() {
    setIsRefreshing(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (!res.ok || !Array.isArray(data.enquiries)) {
        setErrorMessage(data.error || "Unable to refresh enquiries. Please try again.");
        return;
      }
      onEnquiriesChange(() => data.enquiries!);
      onNotify("Enquiries refreshed.");
    } catch {
      setErrorMessage("Network error while loading enquiries. Check backend connection.");
    } finally {
      setIsRefreshing(false);
    }
  }

  async function handleInlineStatusChange(enquiry: EnquiryRecord, nextStatus: EnquiryStatusType) {
    if (enquiry.status === nextStatus) return;
    setSavingRowId(enquiry.id);
    setErrorMessage(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries/${enquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        setErrorMessage(data.error || "Failed to update enquiry status.");
        return;
      }
      onEnquiriesChange((prev) => prev.map((e) => (e.id === enquiry.id ? data.enquiry! : e)));
      if (selectedEnquiryId === enquiry.id) {
        setDrawerStatus(data.enquiry.status);
      }
      onNotify(`Marked ${enquiry.name} as ${formatStatusLabel(nextStatus)}.`);
    } catch {
      setErrorMessage("Network error while updating enquiry status.");
    } finally {
      setSavingRowId(null);
    }
  }

  function openDetailsDrawer(enquiry: EnquiryRecord) {
    setSelectedEnquiryId(enquiry.id);
    setDrawerStatus(enquiry.status);
    setDrawerNotes(enquiry.notes ?? "");
    setDrawerError(null);
  }

  async function handleSaveDrawerChanges(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEnquiry) return;
    setSavingDrawer(true);
    setDrawerError(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          status: drawerStatus,
          notes: drawerNotes,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        setDrawerError(data.error || "Unable to save follow-up changes.");
        return;
      }
      onEnquiriesChange((prev) =>
        prev.map((item) => (item.id === selectedEnquiry.id ? data.enquiry! : item)),
      );
      setDrawerStatus(data.enquiry.status);
      setDrawerNotes(data.enquiry.notes ?? "");
      onNotify("Enquiry details updated.");
    } catch {
      setDrawerError("Network error while saving changes.");
    } finally {
      setSavingDrawer(false);
    }
  }

  function openNotesModal(enquiry: EnquiryRecord) {
    setNotesTarget(enquiry);
    setNotesInput(enquiry.notes ?? "");
    setNotesError(null);
  }

  async function handleSaveNotesModal(e: React.FormEvent) {
    e.preventDefault();
    if (!notesTarget) return;
    setSavingNotes(true);
    setNotesError(null);
    try {
      const res = await fetch(`${getPublicApiUrl()}/api/admin/enquiries/${notesTarget.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ notes: notesInput }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        enquiry?: EnquiryRecord;
        error?: string;
      };
      if (!res.ok || !data.enquiry) {
        setNotesError(data.error || "Failed to save follow-up notes.");
        return;
      }
      onEnquiriesChange((prev) =>
        prev.map((item) => (item.id === notesTarget.id ? data.enquiry! : item)),
      );
      if (selectedEnquiryId === notesTarget.id) {
        setDrawerNotes(data.enquiry.notes ?? "");
      }
      setNotesTarget(null);
      onNotify("Follow-up note saved.");
    } catch {
      setNotesError("Network error while saving follow-up notes.");
    } finally {
      setSavingNotes(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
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
      onEnquiriesChange((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      if (selectedEnquiryId === deleteTarget.id) {
        setSelectedEnquiryId(null);
      }
      setDeleteTarget(null);
      onNotify("Enquiry deleted.");
    } catch {
      setDeleteError("Network error while deleting enquiry.");
    } finally {
      setDeleting(false);
    }
  }

  function handleExportCsv() {
    if (filteredEnquiries.length === 0) return;

    const headers = [
      "Enquiry ID",
      "Student Name",
      "Email",
      "Mobile Number",
      "City",
      "Interested Course",
      "Message",
      "Status",
      "Staff Notes",
      "Source Page",
      "Submitted Date",
      "Last Updated",
    ];

    const rows = filteredEnquiries.map((enq) => [
      escapeCsvCell(enq.id),
      escapeCsvCell(enq.name),
      escapeCsvCell(enq.email ?? ""),
      escapeCsvCell(enq.mobile),
      escapeCsvCell(enq.city),
      escapeCsvCell(enq.courseName),
      escapeCsvCell(enq.message ?? ""),
      escapeCsvCell(formatStatusLabel(enq.status)),
      escapeCsvCell(enq.notes ?? ""),
      escapeCsvCell(enq.sourcePage ?? ""),
      escapeCsvCell(new Date(enq.createdAt).toLocaleString("en-IN")),
      escapeCsvCell(new Date(enq.updatedAt).toLocaleString("en-IN")),
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
    const blob = new Blob([`\uFEFF${csvContent}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `viralstan-enquiries-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(`Exported ${filteredEnquiries.length} enquiries to CSV.`);
  }

  async function copyMobile(enquiry: EnquiryRecord) {
    try {
      await navigator.clipboard.writeText(enquiry.mobile);
      setCopiedPhoneId(enquiry.id);
      setTimeout(() => setCopiedPhoneId((prev) => (prev === enquiry.id ? null : prev)), 2000);
    } catch {
      onNotify("Could not copy mobile number.");
    }
  }

  return (
    <div className="mt-6 space-y-5">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total Enquiries",
            value: counts.all,
            icon: Users,
            tone: "bg-[#2546F0]/10 text-[#2546F0]",
          },
          {
            label: "New",
            value: counts.NEW,
            icon: Clock,
            tone: "bg-sky-100 text-sky-700",
          },
          {
            label: "Contacted",
            value: counts.CONTACTED,
            icon: PhoneCall,
            tone: "bg-amber-100 text-amber-700",
          },
          {
            label: "Enrolled",
            value: counts.ENROLLED,
            icon: CheckCircle2,
            tone: "bg-emerald-100 text-emerald-700",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${stat.tone}`}
            >
              <stat.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                {stat.label}
              </p>
              <p className="font-display text-3xl font-bold leading-tight text-[#0F172A]">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CRM Toolbar: Status Tabs + Search + Course + Date Range + Actions */}
      <div className="space-y-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {/* Top Row: Status Pills & Utility Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
            {(
              [
                { id: "ALL", label: "All", count: counts.all },
                { id: "NEW", label: "New", count: counts.NEW },
                { id: "CONTACTED", label: "Contacted", count: counts.CONTACTED },
                { id: "ENROLLED", label: "Enrolled", count: counts.ENROLLED },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.id);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#2546F0] text-white shadow-sm shadow-[#2546F0]/25"
                      : "bg-[#F4F6FF] text-[#334155] hover:bg-[#E9EEFF]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      active ? "bg-white/20 text-white" : "bg-white text-[#475569]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={refreshEnquiries}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition hover:border-[#2546F0]/40 hover:text-[#2546F0] disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              {isRefreshing ? "Refreshing..." : "Refresh"}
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

        {/* Bottom Row: Search, Course Filter, Date Range & Clear */}
        <div className="grid gap-2.5 border-t border-[#EEF2F7] pt-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
          {/* Search */}
          <div className="relative sm:col-span-2 lg:col-span-4">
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
              placeholder="Search name, email, mobile, city, course..."
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F8FAFC] py-2 pl-9 pr-8 text-xs font-medium text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2546F0]/15"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#64748B] hover:bg-[#E9EEFF] hover:text-[#0F172A]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Course Filter */}
          <div className="lg:col-span-3">
            <select
              aria-label="Filter by interested course"
              value={courseFilter}
              onChange={(e) => {
                setCourseFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2546F0]/15"
            >
              <option value="ALL">All Courses</option>
              {courseFilterOptions.map((courseName) => (
                <option key={courseName} value={courseName}>
                  {courseName}
                </option>
              ))}
            </select>
          </div>

          {/* From Date */}
          <div className="flex items-center gap-1.5 lg:col-span-2">
            <label
              htmlFor="enq-from-date"
              className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-[#64748B]"
            >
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
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2546F0]/15"
            />
          </div>

          {/* To Date */}
          <div className="flex items-center gap-1.5 lg:col-span-2">
            <label
              htmlFor="enq-to-date"
              className="shrink-0 text-[11px] font-semibold uppercase tracking-wide text-[#64748B]"
            >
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
              className="w-full rounded-xl border border-[#D8E0FB] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2546F0]/15"
            />
          </div>

          {/* Clear Filters */}
          <div className="flex justify-end lg:col-span-1">
            <button
              type="button"
              onClick={clearAllFilters}
              disabled={!hasActiveFilters}
              title="Clear all filters"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-[#475569] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-45 lg:w-auto"
            >
              <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="lg:hidden">Clear Filters</span>
              <span className="hidden lg:inline">Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error Alert State */}
      {errorMessage && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span className="font-medium">{errorMessage}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={refreshEnquiries}
              className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-rose-700 shadow-xs ring-1 ring-rose-200 hover:bg-rose-100/60"
            >
              Retry
            </button>
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setErrorMessage(null)}
              className="rounded-lg p-1 text-rose-600 hover:bg-rose-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main CRM Table Surface */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {/* Loading Skeleton State */}
        {isRefreshing ? (
          <div className="divide-y divide-[#EEF2F7] p-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 py-3.5 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-slate-200" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-32 rounded bg-slate-200" />
                    <div className="h-2.5 w-44 rounded bg-slate-100" />
                  </div>
                </div>
                <div className="hidden h-3.5 w-24 rounded bg-slate-100 sm:block" />
                <div className="hidden h-3.5 w-20 rounded bg-slate-100 md:block" />
                <div className="hidden h-6 w-32 rounded-full bg-slate-100 lg:block" />
                <div className="h-7 w-24 rounded-lg bg-slate-200" />
              </div>
            ))}
          </div>
        ) : filteredEnquiries.length === 0 ? (
          /* Empty State */
          <div className="px-6 py-16 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
              <Users className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
              {enquiries.length === 0
                ? "No student enquiries yet"
                : "No enquiries match your current filters"}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#64748B]">
              {enquiries.length === 0
                ? "New student leads submitted through the website forms will appear here automatically."
                : "Try adjusting your search query, status tab, course filter, or date range."}
            </p>
            <div className="mt-5 flex justify-center gap-2.5">
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2546F0] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1A35C9]"
                >
                  <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear All Filters
                </button>
              ) : (
                <button
                  type="button"
                  onClick={refreshEnquiries}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-white px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Refresh Enquiries
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Desktop / Tablet CRM Table with Sticky Header & Horizontal Scroll */}
            <div className="hidden max-h-[640px] overflow-auto md:block">
              <table className="w-full min-w-[1060px] border-collapse text-left text-xs">
                <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B] shadow-[0_1px_0_0_#E2E8F0]">
                  <tr>
                    <th scope="col" className="px-4 py-3">Student</th>
                    <th scope="col" className="px-3.5 py-3">Mobile</th>
                    <th scope="col" className="px-3.5 py-3">City</th>
                    <th scope="col" className="px-3.5 py-3">Interested Course</th>
                    <th scope="col" className="px-3.5 py-3">Message Preview</th>
                    <th scope="col" className="px-3.5 py-3">Submitted</th>
                    <th scope="col" className="px-3.5 py-3">Status</th>
                    <th scope="col" className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EEF2F7]">
                  {paginatedEnquiries.map((enq) => {
                    const submitted = formatDateParts(enq.createdAt);
                    const isSaving = savingRowId === enq.id;
                    const whatsappHref = buildStudentWhatsAppUrl(enq);

                    return (
                      <tr
                        key={enq.id}
                        className="group transition-colors hover:bg-[#F8FAFF]"
                      >
                        {/* Student Name & Email */}
                        <td className="px-4 py-2.5 align-middle">
                          <div className="flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => openDetailsDrawer(enq)}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#E9EEFF] font-display text-[11px] font-bold text-[#2546F0] transition group-hover:bg-[#2546F0] group-hover:text-white"
                              aria-label={`View details for ${enq.name}`}
                            >
                              {getInitials(enq.name)}
                            </button>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => openDetailsDrawer(enq)}
                                className="block max-w-[180px] truncate text-left text-[13px] font-semibold text-[#0F172A] hover:text-[#2546F0]"
                              >
                                {enq.name}
                              </button>
                              <p className="max-w-[180px] truncate text-[11px] text-[#64748B]">
                                {enq.email || "No email provided"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Mobile Number */}
                        <td className="whitespace-nowrap px-3.5 py-2.5 align-middle">
                          <a
                            href={normalizeTelHref(enq.mobile)}
                            className="inline-flex items-center gap-1 font-medium tabular-nums text-[#0F172A] hover:text-[#2546F0]"
                          >
                            {enq.mobile}
                          </a>
                        </td>

                        {/* City */}
                        <td className="whitespace-nowrap px-3.5 py-2.5 align-middle text-[#334155]">
                          {enq.city}
                        </td>

                        {/* Interested Course */}
                        <td className="px-3.5 py-2.5 align-middle">
                          <span
                            title={enq.courseName}
                            className="inline-block max-w-[200px] truncate rounded-full bg-[#E9EEFF]/80 px-2.5 py-1 text-[11px] font-semibold text-[#2546F0]"
                          >
                            {enq.courseName}
                          </span>
                        </td>

                        {/* Message Preview */}
                        <td className="px-3.5 py-2.5 align-middle">
                          <div className="max-w-[210px] space-y-1">
                            <p
                              title={enq.message || undefined}
                              className={`truncate text-xs ${
                                enq.message ? "text-[#334155]" : "italic text-[#94A3B8]"
                              }`}
                            >
                              {enq.message || "No message"}
                            </p>
                            {enq.notes && (
                              <button
                                type="button"
                                onClick={() => openNotesModal(enq)}
                                title={enq.notes}
                                className="inline-flex max-w-full items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 ring-1 ring-amber-200/70 hover:bg-amber-100"
                              >
                                <NotebookPen className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                                <span className="truncate">{enq.notes}</span>
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Submitted Date */}
                        <td className="whitespace-nowrap px-3.5 py-2.5 align-middle tabular-nums">
                          <p className="font-medium text-[#0F172A]">{submitted.date}</p>
                          <p className="text-[11px] text-[#64748B]">{submitted.time}</p>
                        </td>

                        {/* Status Dropdown */}
                        <td className="whitespace-nowrap px-3.5 py-2.5 align-middle">
                          <div className="inline-flex items-center gap-1.5">
                            <select
                              aria-label={`Status for ${enq.name}`}
                              value={enq.status}
                              disabled={isSaving}
                              onChange={(e) =>
                                handleInlineStatusChange(
                                  enq,
                                  e.target.value as EnquiryStatusType,
                                )
                              }
                              className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition focus:outline-none disabled:cursor-wait disabled:opacity-70 ${STATUS_SELECT_STYLES[enq.status]}`}
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value} className="bg-white text-[#0F172A]">
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                            {isSaving && (
                              <Loader2
                                className="h-3.5 w-3.5 animate-spin text-[#2546F0]"
                                aria-label="Saving status"
                              />
                            )}
                          </div>
                        </td>

                        {/* Row Actions */}
                        <td className="whitespace-nowrap px-4 py-2.5 text-right align-middle">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openDetailsDrawer(enq)}
                              title="View full details"
                              aria-label={`View details for ${enq.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <a
                              href={normalizeTelHref(enq.mobile)}
                              title={`Call ${enq.mobile}`}
                              aria-label={`Call ${enq.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2546F0] transition hover:border-[#2546F0] hover:bg-[#E9EEFF]"
                            >
                              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>

                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp follow-up"
                              aria-label={`WhatsApp follow-up for ${enq.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                            >
                              <WhatsAppIcon className="h-3.5 w-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={() => openNotesModal(enq)}
                              title={enq.notes ? "Edit staff notes" : "Add staff notes"}
                              aria-label={`Edit notes for ${enq.name}`}
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                                enq.notes
                                  ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                  : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                              }`}
                            >
                              <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setDeleteTarget(enq);
                                setDeleteError(null);
                              }}
                              title="Delete enquiry"
                              aria-label={`Delete enquiry from ${enq.name}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-100 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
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

            {/* Compact Mobile Layout (< md) */}
            <div className="divide-y divide-[#EEF2F7] md:hidden">
              {paginatedEnquiries.map((enq) => {
                const submitted = formatDateParts(enq.createdAt);
                const isSaving = savingRowId === enq.id;
                const whatsappHref = buildStudentWhatsAppUrl(enq);

                return (
                  <div key={enq.id} className="space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-2">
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

                      <div className="flex shrink-0 items-center gap-1">
                        <select
                          aria-label={`Status for ${enq.name}`}
                          value={enq.status}
                          disabled={isSaving}
                          onChange={(e) =>
                            handleInlineStatusChange(enq, e.target.value as EnquiryStatusType)
                          }
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${STATUS_SELECT_STYLES[enq.status]}`}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-white text-[#0F172A]">
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2546F0]" />}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
                      <span className="font-medium tabular-nums text-[#0F172A]">{enq.mobile}</span>
                      <span>•</span>
                      <span>{enq.city}</span>
                      <span>•</span>
                      <span>
                        {submitted.date} {submitted.time}
                      </span>
                    </div>

                    <div>
                      <span className="inline-block rounded-full bg-[#E9EEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2546F0]">
                        {enq.courseName}
                      </span>
                    </div>

                    {enq.message && (
                      <p className="line-clamp-2 rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#334155]">
                        {enq.message}
                      </p>
                    )}

                    {enq.notes && (
                      <p className="line-clamp-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800">
                        Note: {enq.notes}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-center gap-1.5">
                        <a
                          href={normalizeTelHref(enq.mobile)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A]"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                          Call
                        </a>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openDetailsDrawer(enq)}
                          aria-label={`View details for ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openNotesModal(enq)}
                          aria-label={`Edit notes for ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155]"
                        >
                          <NotebookPen className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeleteTarget(enq);
                            setDeleteError(null);
                          }}
                          aria-label={`Delete enquiry from ${enq.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rose-100 bg-rose-50 text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-col gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
                <span>
                  Showing <strong className="text-[#0F172A]">{showingFrom}</strong>–
                  <strong className="text-[#0F172A]">{showingTo}</strong> of{" "}
                  <strong className="text-[#0F172A]">{filteredEnquiries.length}</strong>
                  {hasActiveFilters && ` (filtered from ${enquiries.length})`}
                </span>

                <label className="inline-flex items-center gap-1.5">
                  <span>Per page:</span>
                  <select
                    aria-label="Records per page"
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value) as PageSize);
                      setCurrentPage(1);
                    }}
                    className="rounded-lg border border-[#D8E0FB] bg-white px-2 py-1 text-xs font-semibold text-[#0F172A] focus:border-[#2546F0] focus:outline-none"
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                </label>
              </div>

              <div className="flex items-center gap-1" role="navigation" aria-label="Enquiries pagination">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Prev
                </button>

                {paginationItems.map((item, idx) =>
                  item === "ellipsis" ? (
                    <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-[#64748B]">
                      ...
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCurrentPage(item)}
                      aria-current={safePage === item ? "page" : undefined}
                      className={`inline-flex h-8 min-w-[2rem] items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                        safePage === item
                          ? "bg-[#2546F0] text-white"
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
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#334155] transition hover:border-[#2546F0] hover:text-[#2546F0] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ENQUIRY DETAILS SIDE DRAWER */}
      {selectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Enquiry details for ${selectedEnquiry.name}`}
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/55 backdrop-blur-[1px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !savingDrawer) {
              setSelectedEnquiryId(null);
            }
          }}
        >
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-6 py-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2546F0] to-[#7c3aed] font-display text-sm font-bold text-white">
                  {getInitials(selectedEnquiry.name)}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-display text-lg font-bold text-[#0F172A]">
                      {selectedEnquiry.name}
                    </h2>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_PILL_STYLES[selectedEnquiry.status]}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLES[selectedEnquiry.status]}`}
                        aria-hidden="true"
                      />
                      {formatStatusLabel(selectedEnquiry.status)}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    ID: {selectedEnquiry.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close enquiry drawer"
                onClick={() => setSelectedEnquiryId(null)}
                className="rounded-full p-2 text-[#64748B] transition hover:bg-[#F1F4FB] hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Quick Follow-Up Actions */}
              <div className="flex flex-wrap gap-2">
                <a
                  href={normalizeTelHref(selectedEnquiry.mobile)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2546F0] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1A35C9]"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  Call Student
                </a>
                <a
                  href={buildStudentWhatsAppUrl(selectedEnquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                {selectedEnquiry.email && (
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8E0FB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                )}
              </div>

              {/* Lead Details Grid */}
              <div className="grid gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Mobile Number
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-semibold tabular-nums text-[#0F172A]">
                      {selectedEnquiry.mobile}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyMobile(selectedEnquiry)}
                      title="Copy mobile number"
                      aria-label="Copy mobile number"
                      className="rounded-md p-1 text-[#64748B] hover:bg-white hover:text-[#2546F0]"
                    >
                      {copiedPhoneId === selectedEnquiry.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Email Address
                  </p>
                  <p className="mt-1 break-all text-sm font-medium text-[#0F172A]">
                    {selectedEnquiry.email || (
                      <span className="italic text-[#94A3B8]">Not provided</span>
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    City
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#0F172A]">
                    <MapPin className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                    {selectedEnquiry.city}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Source Page
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-sm font-medium text-[#0F172A]">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#64748B]" aria-hidden="true" />
                    <span className="truncate">{selectedEnquiry.sourcePage || "/"}</span>
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Interested Course
                  </p>
                  <p className="mt-1 inline-block rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                    {selectedEnquiry.courseName}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Submitted Date
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#334155]">
                    <Calendar className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {new Date(selectedEnquiry.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Last Updated
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium tabular-nums text-[#334155]">
                    <Clock className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                    {new Date(selectedEnquiry.updatedAt).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              {/* Student Message */}
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                  Student Message
                </p>
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#1E293B]">
                  {selectedEnquiry.message ? (
                    selectedEnquiry.message
                  ) : (
                    <span className="italic text-[#94A3B8]">
                      No message was included with this enquiry.
                    </span>
                  )}
                </div>
              </div>

              {/* CRM Follow-up Form */}
              <form
                onSubmit={handleSaveDrawerChanges}
                className="space-y-4 rounded-2xl border border-[#D8E0FB] bg-[#F8FAFF] p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">
                    Staff Follow-Up &amp; Status
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="drawer-status-select"
                    className="mb-1.5 block text-xs font-semibold text-[#334155]"
                  >
                    Enquiry Status
                  </label>
                  <select
                    id="drawer-status-select"
                    value={drawerStatus}
                    onChange={(e) => setDrawerStatus(e.target.value as EnquiryStatusType)}
                    className="w-full rounded-xl border border-[#D8E0FB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F172A] focus:border-[#2546F0] focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="drawer-notes-textarea"
                      className="text-xs font-semibold text-[#334155]"
                    >
                      Staff Follow-Up Notes
                    </label>
                    <span className="text-[11px] tabular-nums text-[#64748B]">
                      {drawerNotes.length}/1000
                    </span>
                  </div>
                  <textarea
                    id="drawer-notes-textarea"
                    rows={4}
                    maxLength={1000}
                    value={drawerNotes}
                    onChange={(e) => setDrawerNotes(e.target.value)}
                    placeholder="Record call outcomes, preferred batch timing, fee discussion, or next follow-up date..."
                    className="w-full rounded-xl border border-[#D8E0FB] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2546F0] focus:outline-none"
                  />
                </div>

                {drawerError && (
                  <p role="alert" className="text-xs font-semibold text-rose-600">
                    {drawerError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingDrawer}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2546F0] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1A35C9] disabled:opacity-60"
                >
                  {savingDrawer ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Saving Changes...
                    </>
                  ) : (
                    "Save Follow-Up Changes"
                  )}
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Delete Enquiry
              </button>
              <button
                type="button"
                onClick={() => setSelectedEnquiryId(null)}
                className="rounded-xl border border-[#D8E0FB] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F4FB]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT STAFF NOTES MODAL */}
      {notesTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Edit staff notes for ${notesTarget.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !savingNotes) {
              setNotesTarget(null);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[#EEF2F7] pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Staff Follow-Up Notes
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {notesTarget.name} &bull; {notesTarget.courseName}
                </p>
              </div>
              <button
                type="button"
                disabled={savingNotes}
                onClick={() => setNotesTarget(null)}
                aria-label="Close notes modal"
                className="rounded-full p-1.5 text-[#64748B] hover:bg-[#F1F4FB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveNotesModal} className="mt-4 space-y-3">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="modal-staff-notes"
                    className="text-xs font-semibold text-[#334155]"
                  >
                    Follow-up Notes
                  </label>
                  <span className="text-[11px] tabular-nums text-[#64748B]">
                    {notesInput.length}/1000
                  </span>
                </div>
                <textarea
                  id="modal-staff-notes"
                  rows={4}
                  maxLength={1000}
                  autoFocus
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="Add call notes, callback schedule, or enrolment status..."
                  className="w-full rounded-xl border border-[#D8E0FB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2546F0] focus:bg-white focus:outline-none"
                />
              </div>

              {notesError && (
                <p role="alert" className="text-xs font-semibold text-rose-600">
                  {notesError}
                </p>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={savingNotes}
                  onClick={() => setNotesTarget(null)}
                  className="rounded-xl border border-[#D8E0FB] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F4F6FF]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingNotes}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2546F0] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1A35C9] disabled:opacity-60"
                >
                  {savingNotes && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {savingNotes ? "Saving..." : "Save Notes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete enquiry"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setDeleteTarget(null);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Delete Enquiry?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Are you sure you want to permanently delete the enquiry from{" "}
                  <strong className="text-[#0F172A]">{deleteTarget.name}</strong> (
                  {deleteTarget.mobile}) for{" "}
                  <strong className="text-[#0F172A]">{deleteTarget.courseName}</strong>? This
                  action cannot be undone.
                </p>
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                aria-label="Close delete confirmation"
                className="rounded-full p-1.5 text-[#64748B] hover:bg-[#F1F4FB]"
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
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#D8E0FB] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F4F6FF]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
              >
                {deleting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
