"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FilePlus2,
  FileText,
  GraduationCap,
  ImageIcon,
  Inbox,
  IndianRupee,
  Laptop,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  PenSquare,
  Plus,
  Search,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { EnquiriesManager } from "@/components/EnquiriesManager";
import { EnquiryActivityChart } from "@/components/EnquiryActivityChart";
import {
  getPublicApiUrl,
  type CategoryRecord,
  type CourseRecord,
  type EnquiryRecord,
  type EnquiryStatusType,
  type PostRecord,
} from "@/lib/api-types";

interface AdminDashboardClientProps {
  adminName: string;
  adminEmail: string;
  databaseConnected: boolean;
  initialCategories: CategoryRecord[];
  initialCourses: CourseRecord[];
  initialEnquiries: EnquiryRecord[];
  initialPosts: PostRecord[];
}

type AdminTab = "overview" | "enquiries" | "courses" | "posts";

const NAV_ITEMS: {
  id: AdminTab;
  label: string;
  title: string;
  hint: string;
  icon: typeof Users;
}[] = [
  { id: "overview", label: "Dashboard", title: "Dashboard Overview", hint: "Live overview of courses, blogs, and student leads", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", title: "Enquiries", hint: "Track, filter, and follow up on student leads", icon: MessageSquare },
  { id: "courses", label: "Courses", title: "Courses", hint: "Create, edit, and publish courses", icon: BookOpen },
  { id: "posts", label: "Blog Posts", title: "Blog Posts", hint: "Write and manage articles", icon: FileText },
];

const OVERVIEW_STATUS_BADGE: Record<EnquiryStatusType, string> = {
  NEW: "border-sky-200 bg-sky-50 text-sky-800",
  CONTACTED: "border-amber-200 bg-amber-50 text-amber-800",
  ENROLLED: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminDashboardClient({
  adminName,
  adminEmail,
  databaseConnected,
  initialCategories,
  initialCourses,
  initialEnquiries,
  initialPosts,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [courses, setCourses] = useState<CourseRecord[]>(initialCourses);
  const [posts, setPosts] = useState<PostRecord[]>(initialPosts);
  const [toast, setToast] = useState<string | null>(null);
  const [enquiryInitialFilter, setEnquiryInitialFilter] = useState<"ALL" | EnquiryStatusType>("ALL");

  // Courses filters & editor modal
  const [courseQuery, setCourseQuery] = useState("");
  const [courseCatFilter, setCourseCatFilter] = useState("all");
  const [editingCourse, setEditingCourse] = useState<CourseRecord | null>(null);
  const [showCourseModal, setShowCourseModal] = useState(false);

  // Course form state
  const [cTitle, setCTitle] = useState("");
  const [cSlug, setCSlug] = useState("");
  const [cCategoryId, setCCategoryId] = useState(initialCategories[0]?.id || "");
  const [cSummary, setCSummary] = useState("");
  const [cDescription, setCDescription] = useState("");
  const [cDuration, setCDuration] = useState("8 Weeks");
  const [cMode, setCMode] = useState<"ONLINE" | "CLASSROOM" | "HYBRID">("HYBRID");
  const [cFee, setCFee] = useState("₹14,999");
  const [cLevel, setCLevel] = useState("Beginner to Intermediate");
  const [cBadge, setCBadge] = useState("");
  const [cImageUrl, setCImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [isDraggingImage, setIsDraggingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const thumbnailInputRef = useRef<HTMLInputElement>(null);
  const [cOutcomesText, setCOutcomesText] = useState("");
  const [cSyllabusText, setCSyllabusText] = useState("");
  const [cFeatured, setCFeatured] = useState(false);
  const [cPublished, setCPublished] = useState(true);
  const [savingCourse, setSavingCourse] = useState(false);

  // Post modal state
  const [editingPost, setEditingPost] = useState<PostRecord | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [pTitle, setPTitle] = useState("");
  const [pSlug, setPSlug] = useState("");
  const [pCategory, setPCategory] = useState("Career Guide");
  const [pAuthor, setPAuthor] = useState(adminName);
  const [pReadTime, setPReadTime] = useState("5 min read");
  const [pExcerpt, setPExcerpt] = useState("");
  const [pContent, setPContent] = useState("");
  const [pPublished, setPPublished] = useState(true);
  const [savingPost, setSavingPost] = useState(false);

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: "course" | "post";
    id: string;
    title: string;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Preview modal state
  const [previewTarget, setPreviewTarget] = useState<
    | { kind: "course"; course: CourseRecord; isUnsavedDraft?: boolean }
    | { kind: "post"; post: PostRecord; isUnsavedDraft?: boolean }
    | null
  >(null);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const filteredCourses = useMemo(() => {
    const q = courseQuery.trim().toLowerCase();
    return courses.filter((c) => {
      if (courseCatFilter !== "all" && c.categoryId !== courseCatFilter) return false;
      if (!q) return true;
      return c.title.toLowerCase().includes(q) || c.categoryName.toLowerCase().includes(q);
    });
  }, [courses, courseCatFilter, courseQuery]);

  async function handleSignOut() {
    await fetch(`${getPublicApiUrl()}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    }).catch(() => null);
    router.push("/admin/login");
    router.refresh();
  }

  function openEnquiriesTab(filter: "ALL" | EnquiryStatusType = "ALL") {
    setEnquiryInitialFilter(filter);
    setActiveTab("enquiries");
  }

  async function toggleCoursePublish(course: CourseRecord) {
    const res = await fetch(`${getPublicApiUrl()}/api/admin/courses/${course.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ isPublished: !course.isPublished }),
    });
    const data = (await res.json()) as { course?: CourseRecord; error?: string };
    if (!res.ok || !data.course) {
      notify(data.error || "Could not update visibility.");
      return;
    }
    setCourses((prev) => prev.map((c) => (c.id === course.id ? data.course! : c)));
    notify(data.course.isPublished ? "Course published." : "Course hidden from catalog.");
  }

  function openNewCourseModal() {
    setEditingCourse(null);
    setCTitle("");
    setCSlug("");
    setCCategoryId(initialCategories[0]?.id || "");
    setCSummary("");
    setCDescription("");
    setCDuration("8 Weeks");
    setCMode("HYBRID");
    setCFee("₹14,999");
    setCLevel("Beginner to Intermediate");
    setCBadge("");
    setCImageUrl("");
    setImageUploadError(null);
    setCOutcomesText(
      "Master practical workflows\nBuild a mentor-reviewed portfolio project",
    );
    setCSyllabusText(
      "Module 01 | Foundations & Setup | Core concepts, Audience & strategy, Tool setup\nModule 02 | Live Execution | Hands-on campaign execution, Optimization, Final project",
    );
    setCFeatured(false);
    setCPublished(true);
    setShowCourseModal(true);
  }

  function openEditCourseModal(course: CourseRecord) {
    setEditingCourse(course);
    setCTitle(course.title);
    setCSlug(course.slug);
    setCCategoryId(course.categoryId);
    setCSummary(course.shortSummary);
    setCDescription(course.description);
    setCDuration(course.duration);
    setCMode(course.mode);
    setCFee(course.fee);
    setCLevel(course.level);
    setCBadge(course.badge || "");
    setCImageUrl(course.imageUrl || "");
    setImageUploadError(null);
    setCOutcomesText(course.outcomes.join("\n"));
    setCSyllabusText(
      course.syllabus
        .map((s) => `${s.module} | ${s.title} | ${s.topics.join(", ")}`)
        .join("\n"),
    );
    setCFeatured(course.isFeatured);
    setCPublished(course.isPublished);
    setShowCourseModal(true);
  }

  async function handleThumbnailFile(file: File) {
    setImageUploadError(null);
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowed.includes(file.type.toLowerCase())) {
      setImageUploadError("Only JPG, PNG, and WebP images are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageUploadError("Image size must be 5 MB or less.");
      return;
    }

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("thumbnail", file);

      const res = await fetch(`${getPublicApiUrl()}/api/admin/uploads/course-thumbnail`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        imageUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.imageUrl) {
        setImageUploadError(data.error || "Failed to upload course thumbnail.");
        return;
      }
      setCImageUrl(data.imageUrl);
      notify("Thumbnail uploaded.");
    } catch {
      setImageUploadError("Network error while uploading image.");
    } finally {
      setUploadingImage(false);
    }
  }

  async function saveCourse(e: React.FormEvent) {
    e.preventDefault();
    setSavingCourse(true);
    try {
      const outcomes = cOutcomesText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      const syllabus = cSyllabusText
        .split("\n")
        .map((line, i) => {
          const parts = line.split("|").map((p) => p.trim());
          return {
            module: parts[0] || `Module 0${i + 1}`,
            title: parts[1] || "Core Training",
            topics: (parts[2] || "Practical hands-on session")
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
          };
        })
        .filter((m) => m.title);

      const payload = {
        title: cTitle,
        slug: cSlug || slugify(cTitle),
        categoryId: cCategoryId,
        shortSummary: cSummary,
        description: cDescription,
        duration: cDuration,
        mode: cMode,
        fee: cFee,
        level: cLevel,
        badge: cBadge || null,
        imageUrl: cImageUrl || null,
        outcomes: outcomes.length > 0 ? outcomes : ["Hands-on practical training"],
        syllabus:
          syllabus.length > 0
            ? syllabus
            : [
                {
                  module: "Module 01",
                  title: "Core Curriculum",
                  topics: ["Guided workshops and project review"],
                },
              ],
        faqs: editingCourse?.faqs ?? [],
        isFeatured: cFeatured,
        isPublished: cPublished,
        order: editingCourse?.order ?? courses.length + 1,
      };

      const url = editingCourse
        ? `${getPublicApiUrl()}/api/admin/courses/${editingCourse.id}`
        : `${getPublicApiUrl()}/api/admin/courses`;
      const method = editingCourse ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { course?: CourseRecord; error?: string };
      if (!res.ok || !data.course) {
        notify(data.error || "Unable to save course.");
        return;
      }

      if (editingCourse) {
        setCourses((prev) => prev.map((c) => (c.id === editingCourse.id ? data.course! : c)));
        notify("Course updated.");
      } else {
        setCourses((prev) => [...prev, data.course!]);
        notify("Course created.");
      }
      setShowCourseModal(false);
    } finally {
      setSavingCourse(false);
    }
  }

  function openNewPostModal() {
    setEditingPost(null);
    setPTitle("");
    setPSlug("");
    setPCategory("Career Guide");
    setPAuthor(adminName);
    setPReadTime("5 min read");
    setPExcerpt("");
    setPContent("");
    setPPublished(true);
    setShowPostModal(true);
  }

  function openEditPostModal(post: PostRecord) {
    setEditingPost(post);
    setPTitle(post.title);
    setPSlug(post.slug);
    setPCategory(post.category);
    setPAuthor(post.authorName);
    setPReadTime(post.readTime);
    setPExcerpt(post.excerpt);
    setPContent(post.content);
    setPPublished(post.isPublished);
    setShowPostModal(true);
  }

  async function savePost(e: React.FormEvent) {
    e.preventDefault();
    setSavingPost(true);
    try {
      const payload = {
        title: pTitle,
        slug: pSlug || slugify(pTitle),
        category: pCategory,
        authorName: pAuthor,
        readTime: pReadTime,
        excerpt: pExcerpt,
        content: pContent,
        isPublished: pPublished,
      };
      const url = editingPost
        ? `${getPublicApiUrl()}/api/admin/posts/${editingPost.id}`
        : `${getPublicApiUrl()}/api/admin/posts`;
      const method = editingPost ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { post?: PostRecord; error?: string };
      if (!res.ok || !data.post) {
        notify(data.error || "Unable to save blog post.");
        return;
      }

      if (editingPost) {
        setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? data.post! : p)));
        notify("Blog post updated.");
      } else {
        setPosts((prev) => [data.post!, ...prev]);
        notify("Blog post published.");
      }
      setShowPostModal(false);
    } finally {
      setSavingPost(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const endpoint =
        deleteTarget.kind === "course"
          ? `${getPublicApiUrl()}/api/admin/courses/${deleteTarget.id}`
          : `${getPublicApiUrl()}/api/admin/posts/${deleteTarget.id}`;

      const res = await fetch(endpoint, {
        method: "DELETE",
        credentials: "include",
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        notify(data.error || `Unable to delete ${deleteTarget.kind}.`);
        return;
      }

      if (deleteTarget.kind === "course") {
        setCourses((prev) => prev.filter((c) => c.id !== deleteTarget.id));
        notify("Course deleted.");
      } else {
        setPosts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        notify("Blog post deleted.");
      }
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  function openCourseDraftPreview() {
    const cat = initialCategories.find((c) => c.id === cCategoryId) ?? initialCategories[0];
    const outcomes = cOutcomesText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const syllabus = cSyllabusText
      .split("\n")
      .map((line, i) => {
        const parts = line.split("|").map((p) => p.trim());
        return {
          module: parts[0] || `Module 0${i + 1}`,
          title: parts[1] || "Core Training",
          topics: (parts[2] || "Practical hands-on session")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        };
      })
      .filter((m) => m.title);

    const draftCourse: CourseRecord = {
      id: editingCourse?.id || "draft-preview",
      slug: cSlug || slugify(cTitle) || "course-preview",
      title: cTitle || "Untitled Course",
      shortSummary: cSummary || "No short summary added yet.",
      description: cDescription || "No course description added yet.",
      categoryId: cat?.id || "",
      categorySlug: cat?.slug || "programs",
      categoryName: cat?.name || "Course",
      duration: cDuration || "TBD",
      mode: cMode,
      fee: cFee || "TBD",
      level: cLevel || "Beginner to Intermediate",
      badge: cBadge || null,
      imageUrl: cImageUrl || null,
      outcomes: outcomes.length > 0 ? outcomes : ["Hands-on practical training"],
      syllabus:
        syllabus.length > 0
          ? syllabus
          : [{ module: "Module 01", title: "Core Curriculum", topics: ["Guided workshops"] }],
      faqs: editingCourse?.faqs ?? [],
      isFeatured: cFeatured,
      isPublished: cPublished,
      order: editingCourse?.order ?? courses.length + 1,
      createdAt: editingCourse?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPreviewTarget({ kind: "course", course: draftCourse, isUnsavedDraft: true });
  }

  function openPostDraftPreview() {
    const draftPost: PostRecord = {
      id: editingPost?.id || "draft-post-preview",
      slug: pSlug || slugify(pTitle) || "post-preview",
      title: pTitle || "Untitled Blog Post",
      excerpt: pExcerpt || "No excerpt added yet.",
      content: pContent || "No article body added yet.",
      category: pCategory || "Career Guide",
      authorName: pAuthor || adminName,
      readTime: pReadTime || "5 min read",
      isPublished: pPublished,
      publishedAt: editingPost?.publishedAt || new Date().toISOString(),
      createdAt: editingPost?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPreviewTarget({ kind: "post", post: draftPost, isUnsavedDraft: true });
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === "NEW").length;
  const enrolledEnquiriesCount = enquiries.filter((e) => e.status === "ENROLLED").length;
  const publishedPostsCount = posts.filter((p) => p.isPublished).length;
  const draftPostsCount = posts.length - publishedPostsCount;
  const activeNavMeta = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#F1F4FB]">
      {/* Sidebar (desktop) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden bg-[#0b0b1a] text-white transition-[width] duration-200 lg:flex ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 bottom-10 h-56 w-56 rounded-full bg-[#ff2d75]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full bg-[#22d3ee]/15 blur-3xl"
        />

        <div
          className={`relative flex h-16 items-center border-b border-white/10 ${
            sidebarCollapsed ? "justify-center px-2" : "justify-between px-4"
          }`}
        >
          {!sidebarCollapsed && (
            <span className="rounded-xl bg-white px-2.5 py-1.5 shadow-sm">
              <BrandLogo href="/admin" />
            </span>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav className="relative flex-1 space-y-1 px-3 py-5" aria-label="Admin sections">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            const badgeCount =
              id === "enquiries"
                ? newEnquiriesCount
                : id === "courses"
                  ? courses.length
                  : posts.length;
            const showNewBadge = id === "enquiries" && newEnquiriesCount > 0;
            return (
              <button
                key={id}
                type="button"
                title={sidebarCollapsed ? label : undefined}
                onClick={() => (id === "enquiries" ? openEnquiriesTab("ALL") : setActiveTab(id))}
                aria-current={active ? "page" : undefined}
                className={`group flex w-full items-center rounded-xl py-2.5 text-sm font-semibold transition ${
                  sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
                } ${
                  active
                    ? "bg-gradient-to-r from-[#2546F0] to-[#7c3aed] text-white shadow-lg shadow-[#2546F0]/30"
                    : "text-white/70 hover:bg-white/8 hover:text-white"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-left">{label}</span>
                    {showNewBadge ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          active ? "bg-white/25 text-white" : "bg-[#2546F0] text-white"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    ) : id !== "overview" ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          active ? "bg-white/20 text-white" : "bg-white/10 text-white/60"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    ) : null}
                  </>
                )}
              </button>
            );
          })}

          <div className="my-3 border-t border-white/10 pt-3">
            {!sidebarCollapsed && (
              <p className="px-3.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Quick Create
              </p>
            )}
            <button
              type="button"
              title={sidebarCollapsed ? "Add Course" : undefined}
              onClick={() => {
                setActiveTab("courses");
                openNewCourseModal();
              }}
              className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/8 hover:text-white ${
                sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
              }`}
            >
              <FilePlus2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span className="flex-1 text-left">Add Course</span>}
            </button>
            <button
              type="button"
              title={sidebarCollapsed ? "Add Blog" : undefined}
              onClick={() => {
                setActiveTab("posts");
                openNewPostModal();
              }}
              className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/8 hover:text-white ${
                sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
              }`}
            >
              <PenSquare className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              {!sidebarCollapsed && <span className="flex-1 text-left">Add Blog</span>}
            </button>
          </div>
        </nav>

        <div className="relative space-y-1 border-t border-white/10 p-3">
          <Link
            href="/"
            target="_blank"
            title={sidebarCollapsed ? "View Website" : undefined}
            className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/8 hover:text-white ${
              sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
            }`}
          >
            <ExternalLink className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>View Website</span>}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            title={sidebarCollapsed ? "Logout" : undefined}
            className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300 ${
              sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
            }`}
          >
            <LogOut className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className={`transition-[padding] duration-200 ${sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"}`}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/90 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <BrandLogo href="/admin" />
              </div>
              <div className="hidden min-w-0 lg:block">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2546F0]">
                  Viralstan Academy Admin
                </p>
                <h1 className="font-display text-lg font-bold leading-tight text-[#0F172A]">
                  {activeNavMeta.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openEnquiriesTab(newEnquiriesCount > 0 ? "NEW" : "ALL")}
                className={`hidden items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:inline-flex ${
                  newEnquiriesCount > 0
                    ? "border-[#D8E0FB] bg-[#F4F6FF] text-[#2546F0] hover:border-[#2546F0]"
                    : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2546F0]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    newEnquiriesCount > 0 ? "bg-[#2546F0]" : "bg-emerald-500"
                  }`}
                  aria-hidden="true"
                />
                {newEnquiriesCount > 0
                  ? `${newEnquiriesCount} New ${newEnquiriesCount === 1 ? "Enquiry" : "Enquiries"}`
                  : "All Enquiries Reviewed"}
              </button>

              <span
                className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold xl:inline-flex ${
                  databaseConnected
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-amber-200 bg-amber-50 text-amber-700"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${databaseConnected ? "bg-emerald-500" : "bg-amber-500"}`}
                  aria-hidden="true"
                />
                {databaseConnected ? "MySQL Connected" : "Local Dev Store"}
              </span>

              <div className="hidden items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white py-1 pl-1.5 pr-3.5 shadow-2xs sm:flex">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ff2d75] via-[#8b5cf6] to-[#2546F0] text-xs font-bold text-white">
                  {adminName.trim().charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="max-w-[9rem] truncate text-xs font-bold text-[#0F172A]">
                    {adminName}
                  </p>
                  <p className="max-w-[11rem] truncate text-[11px] text-[#64748B]">
                    {adminEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 lg:hidden">
                <Link
                  href="/"
                  target="_blank"
                  aria-label="View Website"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign Out"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0F172A] text-white"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile section tabs */}
          <div className="flex gap-2 overflow-x-auto border-t border-[#E2E8F0] px-4 py-2 lg:hidden">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => (id === "enquiries" ? openEnquiriesTab("ALL") : setActiveTab(id))}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                  activeTab === id
                    ? "bg-gradient-to-r from-[#2546F0] to-[#7c3aed] text-white"
                    : "bg-[#F1F4FB] text-[#334155]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
                {id === "enquiries" && newEnquiriesCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      activeTab === id ? "bg-white/20 text-white" : "bg-[#2546F0] text-white"
                    }`}
                  >
                    {newEnquiriesCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </header>

        {toast && (
          <div
            role="status"
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
          >
            {toast}
          </div>
        )}

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* OVERVIEW DASHBOARD TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">Quick Actions</h2>
                <p className="mt-0.5 text-sm text-[#64748B]">
                  Jump straight into managing courses, publishing articles, or handling student enquiries.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("courses");
                    openNewCourseModal();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:opacity-95"
                >
                  <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                  Add Course
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("posts");
                    openNewPostModal();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  <PenSquare className="h-4 w-4 text-[#7c3aed]" aria-hidden="true" />
                  Add Blog
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiriesTab("ALL")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  <Inbox className="h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                  Enquiries
                  {newEnquiriesCount > 0 && (
                    <span className="rounded-full bg-[#E9EEFF] px-1.5 py-0.5 text-[10px] font-bold text-[#2546F0]">
                      {newEnquiriesCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("courses")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  <BookOpen className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                  Manage Courses
                </button>
              </div>
            </section>

            {/* 6 KPI Stat Cards (3x2 Grid) */}
            <section
              aria-label="Dashboard statistics"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {[
                {
                  label: "Total Courses",
                  value: courses.length,
                  icon: BookOpen,
                  tone: "bg-[#E9EEFF] text-[#2546F0]",
                  onClick: () => setActiveTab("courses"),
                },
                {
                  label: "Published Blogs",
                  value: publishedPostsCount,
                  icon: FileCheck2,
                  tone: "bg-emerald-50 text-emerald-600",
                  onClick: () => setActiveTab("posts"),
                },
                {
                  label: "Draft Blogs",
                  value: draftPostsCount,
                  icon: Edit3,
                  tone: "bg-amber-50 text-amber-600",
                  onClick: () => setActiveTab("posts"),
                },
                {
                  label: "Total Enquiries",
                  value: enquiries.length,
                  icon: Inbox,
                  tone: "bg-slate-100 text-[#0F172A]",
                  onClick: () => openEnquiriesTab("ALL"),
                },
                {
                  label: "New Enquiries",
                  value: newEnquiriesCount,
                  icon: Mail,
                  tone: "bg-sky-50 text-sky-600",
                  onClick: () => openEnquiriesTab("NEW"),
                },
                {
                  label: "Enrolled Leads",
                  value: enrolledEnquiriesCount,
                  icon: CheckCircle2,
                  tone: "bg-emerald-50 text-emerald-600",
                  onClick: () => openEnquiriesTab("ENROLLED"),
                },
              ].map((stat) => (
                <button
                  key={stat.label}
                  type="button"
                  onClick={stat.onClick}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-[#2546F0]/35 hover:shadow-md"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-bold leading-none text-[#0F172A]">
                      {stat.value}
                    </p>
                  </div>
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${stat.tone}`}>
                    <stat.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </section>

            {/* Enquiry Activity Chart (Last 14 Days) */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">
                    Enquiry Activity (Last 14 Days)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {databaseConnected
                      ? "Daily course enquiry submissions persisted to MySQL."
                      : "Daily course enquiry submissions stored in local dev store."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiriesTab("ALL")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2546F0] hover:underline"
                >
                  View All
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <EnquiryActivityChart enquiries={enquiries} />
            </section>

            {/* Recent Enquiries Preview */}
            <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between border-b border-[#EEF2F7] px-5 py-4 sm:px-6">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0F172A]">
                    Recent Enquiries
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Latest student leads received from the website
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openEnquiriesTab("ALL")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2546F0] hover:underline"
                >
                  Open Enquiries CRM
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {enquiries.length === 0 ? (
                <div className="px-6 py-10 text-center text-sm text-[#64748B]">
                  No student enquiries yet. New submissions will appear here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#EEF2F7] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      <tr>
                        <th className="px-5 py-3">Student</th>
                        <th className="px-4 py-3">Mobile</th>
                        <th className="px-4 py-3">Course</th>
                        <th className="px-4 py-3">City</th>
                        <th className="px-4 py-3">Submitted</th>
                        <th className="px-5 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF2F7]">
                      {enquiries.slice(0, 5).map((enq) => (
                        <tr
                          key={enq.id}
                          onClick={() => openEnquiriesTab("ALL")}
                          className="cursor-pointer transition hover:bg-[#F8FAFF]"
                        >
                          <td className="px-5 py-3">
                            <p className="font-semibold text-[#0F172A]">{enq.name}</p>
                            <p className="text-[11px] text-[#64748B]">{enq.email || "No email"}</p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 font-medium text-[#0F172A]">
                            {enq.mobile}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-block max-w-[14rem] truncate rounded-full bg-[#E9EEFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2546F0]">
                              {enq.courseName}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-[#475569]">{enq.city}</td>
                          <td className="whitespace-nowrap px-4 py-3 text-[#64748B]">
                            {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                            })}
                          </td>
                          <td className="whitespace-nowrap px-5 py-3 text-right">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${OVERVIEW_STATUS_BADGE[enq.status]}`}
                            >
                              {enq.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <EnquiriesManager
            enquiries={enquiries}
            courses={courses}
            statusFilter={enquiryInitialFilter}
            onStatusFilterChange={setEnquiryInitialFilter}
            onEnquiriesChange={setEnquiries}
            onNotify={notify}
          />
        )}

        {/* COURSES TAB */}
        {activeTab === "courses" && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "Total Courses", value: courses.length, icon: BookOpen, tone: "bg-[#2546F0]/10 text-[#2546F0]" },
                { label: "Visible", value: courses.filter((c) => c.isPublished).length, icon: Eye, tone: "bg-emerald-100 text-emerald-700" },
                { label: "Hidden", value: courses.filter((c) => !c.isPublished).length, icon: EyeOff, tone: "bg-slate-200 text-slate-600" },
                { label: "Featured", value: courses.filter((c) => c.isFeatured).length, icon: GraduationCap, tone: "bg-[#8b5cf6]/10 text-[#8b5cf6]" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${stat.tone}`}>
                    <stat.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">{stat.label}</p>
                    <p className="font-display text-3xl font-bold leading-tight text-[#0F172A]">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-2.5">
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" aria-hidden="true" />
                  <input
                    type="search"
                    value={courseQuery}
                    onChange={(e) => setCourseQuery(e.target.value)}
                    placeholder="Search courses..."
                    className="w-full rounded-full border border-[#D8E0FB] bg-[#F4F6FF]/70 py-2.5 pl-10 pr-4 text-sm focus:border-[#2546F0] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2546F0]/10"
                  />
                </div>
                <select
                  aria-label="Filter by category"
                  value={courseCatFilter}
                  onChange={(e) => setCourseCatFilter(e.target.value)}
                  className="rounded-full border border-[#D8E0FB] bg-[#F4F6FF]/70 px-4 py-2.5 text-sm font-medium focus:border-[#2546F0] focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {initialCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <span className="text-xs font-medium text-[#64748B]">
                  {filteredCourses.length} of {courses.length}
                </span>
              </div>

              <button
                type="button"
                onClick={openNewCourseModal}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:opacity-90"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Course
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <tr>
                      <th className="px-5 py-3.5">Course</th>
                      <th className="px-5 py-3.5">Category</th>
                      <th className="px-5 py-3.5">Duration / Mode</th>
                      <th className="px-5 py-3.5">Fee</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2F7]">
                    {filteredCourses.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-14 text-center text-sm text-[#64748B]">
                          No courses match your filters.
                        </td>
                      </tr>
                    )}
                    {filteredCourses.map((course) => (
                      <tr key={course.id} className="transition hover:bg-[#F8FAFF]">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3.5">
                            {course.imageUrl ? (
                              <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F4F6FF]">
                                <Image src={course.imageUrl} alt={course.title} fill unoptimized className="object-cover" />
                              </div>
                            ) : (
                              <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-slate-400">
                                <ImageIcon className="h-4 w-4" aria-hidden="true" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="max-w-[18rem] truncate font-display font-bold text-[#0F172A]">
                                {course.title}
                                {course.isFeatured && (
                                  <span className="ml-2 rounded-full bg-[#8b5cf6]/10 px-2 py-0.5 text-[10px] font-bold uppercase text-[#7c3aed]">
                                    Featured
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-[#64748B]">/courses/{course.slug}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                            {course.categoryName}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-[#334155]">
                          <p className="font-medium">{course.duration}</p>
                          <p className="text-xs text-[#64748B]">{course.mode}</p>
                        </td>
                        <td className="px-5 py-4 font-display font-bold text-[#0F172A]">{course.fee}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                              course.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${course.isPublished ? "bg-emerald-500" : "bg-slate-400"}`} aria-hidden="true" />
                            {course.isPublished ? "Visible" : "Hidden"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              title="Preview"
                              aria-label={`Preview ${course.title}`}
                              onClick={() => setPreviewTarget({ kind: "course", course })}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-[#E2E8F0] text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                            >
                              <Monitor className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              title={course.isPublished ? "Hide from website" : "Publish to website"}
                              aria-label={course.isPublished ? `Hide ${course.title}` : `Publish ${course.title}`}
                              onClick={() => toggleCoursePublish(course)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-[#E2E8F0] text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                            >
                              {course.isPublished ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                            </button>
                            <button
                              type="button"
                              title="Edit"
                              aria-label={`Edit ${course.title}`}
                              onClick={() => openEditCourseModal(course)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-transparent bg-[#E9EEFF] text-[#2546F0] hover:bg-[#D8E0FB]"
                            >
                              <Edit3 className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              aria-label={`Delete ${course.title}`}
                              onClick={() => setDeleteTarget({ kind: "course", id: course.id, title: course.title })}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* BLOG POSTS TAB */}
        {activeTab === "posts" && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#F1F4FB] px-3.5 py-1.5 text-[#334155]">{posts.length} total</span>
                <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-emerald-700">
                  {posts.filter((p) => p.isPublished).length} published
                </span>
                <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-slate-600">
                  {posts.filter((p) => !p.isPublished).length} drafts
                </span>
              </div>
              <button
                type="button"
                onClick={openNewPostModal}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2546F0] to-[#7c3aed] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2546F0]/25 transition hover:opacity-90"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                New Blog Post
              </button>
            </div>

            {posts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-14 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#E9EEFF] text-[#2546F0]">
                  <FileText className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">No blog posts yet</h3>
                <p className="mt-1 text-sm text-[#64748B]">Write your first article to publish it on the website blog.</p>
                <button
                  type="button"
                  onClick={openNewPostModal}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2546F0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1A35C9]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  New Blog Post
                </button>
              </div>
            ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-[#2546F0]/40 hover:shadow-[0_18px_40px_-20px_rgba(37,70,240,0.35)]"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2546F0] via-[#7c3aed] to-[#ff2d75] opacity-0 transition-opacity group-hover:opacity-100" />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                        {post.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                          post.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${post.isPublished ? "bg-emerald-500" : "bg-slate-400"}`} aria-hidden="true" />
                        {post.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                    <h3 className="mt-4 line-clamp-2 font-display text-lg font-bold leading-snug text-[#0F172A]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">{post.excerpt}</p>
                  </div>

                  <div className="mt-5 border-t border-[#EEF2F7] pt-4">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#334155]">
                        <User className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                        {post.authorName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {new Date(post.publishedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditPostModal(post)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E9EEFF] px-3.5 py-2 text-xs font-semibold text-[#2546F0] transition hover:bg-[#D8E0FB]"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        Edit Post
                      </button>
                      <button
                        type="button"
                        title="Preview"
                        aria-label={`Preview ${post.title}`}
                        onClick={() => setPreviewTarget({ kind: "post", post })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-[#E2E8F0] text-[#334155] hover:border-[#2546F0] hover:text-[#2546F0]"
                      >
                        <Monitor className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        title="Delete"
                        aria-label={`Delete ${post.title}`}
                        onClick={() => setDeleteTarget({ kind: "post", id: post.id, title: post.title })}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border transition border-rose-100 bg-rose-50 text-rose-600 hover:bg-rose-100"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            )}
          </div>
        )}
        </div>
      </div>

      {/* COURSE MODAL */}
      {showCourseModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingCourse ? "Edit Course" : "Add Course"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E9EEFF] pb-4">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {editingCourse ? `Edit: ${editingCourse.title}` : "Add New Course"}
              </h2>
              <button
                type="button"
                onClick={() => setShowCourseModal(false)}
                aria-label="Close course modal"
                className="rounded-full p-2 text-slate-500 hover:bg-[#F4F6FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={saveCourse} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Course Title
                  </label>
                  <input
                    required
                    value={cTitle}
                    onChange={(e) => {
                      setCTitle(e.target.value);
                      if (!editingCourse) setCSlug(slugify(e.target.value));
                    }}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    URL Slug
                  </label>
                  <input
                    required
                    value={cSlug}
                    onChange={(e) => setCSlug(slugify(e.target.value))}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Category
                  </label>
                  <select
                    value={cCategoryId}
                    onChange={(e) => setCCategoryId(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  >
                    {initialCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Duration
                  </label>
                  <input
                    required
                    value={cDuration}
                    onChange={(e) => setCDuration(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Mode</label>
                  <select
                    value={cMode}
                    onChange={(e) => setCMode(e.target.value as "ONLINE" | "CLASSROOM" | "HYBRID")}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  >
                    <option value="HYBRID">Hybrid (Online + Classroom)</option>
                    <option value="ONLINE">Online</option>
                    <option value="CLASSROOM">Classroom</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Fee</label>
                  <input
                    required
                    value={cFee}
                    onChange={(e) => setCFee(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Level</label>
                  <input
                    required
                    value={cLevel}
                    onChange={(e) => setCLevel(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Badge (Optional)
                  </label>
                  <input
                    value={cBadge}
                    onChange={(e) => setCBadge(e.target.value)}
                    placeholder="e.g. Flagship"
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Course Thumbnail Uploader */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F172A]">
                  Course Thumbnail{" "}
                  <span className="font-normal text-[#475569]">
                    (JPG, PNG, or WebP &bull; Max 5 MB)
                  </span>
                </label>

                <input
                  ref={thumbnailInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleThumbnailFile(file);
                    e.target.value = "";
                  }}
                />

                {cImageUrl ? (
                  <div className="overflow-hidden rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/50">
                    <div className="relative aspect-[16/9] w-full bg-slate-100">
                      <Image
                        src={cImageUrl}
                        alt="Course thumbnail preview"
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D8E0FB] bg-white px-4 py-3">
                      <span className="truncate text-xs text-[#475569]">{cImageUrl}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          disabled={uploadingImage}
                          onClick={() => thumbnailInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0] disabled:opacity-60"
                        >
                          {uploadingImage ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          Replace Image
                        </button>
                        <button
                          type="button"
                          disabled={uploadingImage}
                          onClick={() => {
                            setCImageUrl("");
                            setImageUploadError(null);
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => !uploadingImage && thumbnailInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && !uploadingImage) {
                        e.preventDefault();
                        thumbnailInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingImage(true);
                    }}
                    onDragLeave={() => setIsDraggingImage(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingImage(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) void handleThumbnailFile(file);
                    }}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition ${
                      isDraggingImage
                        ? "border-[#2546F0] bg-[#E9EEFF]/60"
                        : "border-[#CBD5E1] bg-[#F4F6FF]/50 hover:border-[#2546F0]/60 hover:bg-[#F4F6FF]"
                    }`}
                  >
                    {uploadingImage ? (
                      <>
                        <Loader2
                          className="h-7 w-7 animate-spin text-[#2546F0]"
                          aria-hidden="true"
                        />
                        <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                          Uploading thumbnail...
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9EEFF] text-[#2546F0]">
                          <Upload className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                          Click to upload or drag &amp; drop
                        </p>
                        <p className="mt-1 text-xs text-[#475569]">
                          Recommended 16:9 &bull; JPG, PNG, or WebP up to 5 MB
                        </p>
                      </>
                    )}
                  </div>
                )}

                {imageUploadError && (
                  <p role="alert" className="mt-2 text-xs font-semibold text-rose-600">
                    {imageUploadError}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                  Short Summary
                </label>
                <textarea
                  required
                  rows={2}
                  value={cSummary}
                  onChange={(e) => setCSummary(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                  Full Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={cDescription}
                  onChange={(e) => setCDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                  Learning Outcomes (one per line)
                </label>
                <textarea
                  rows={3}
                  value={cOutcomesText}
                  onChange={(e) => setCOutcomesText(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                  Syllabus Modules (format: Module 01 | Title | topic 1, topic 2)
                </label>
                <textarea
                  rows={3}
                  value={cSyllabusText}
                  onChange={(e) => setCSyllabusText(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={cPublished}
                    onChange={(e) => setCPublished(e.target.checked)}
                  />
                  Visible on website
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={cFeatured}
                    onChange={(e) => setCFeatured(e.target.checked)}
                  />
                  Feature on Home page
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EEFF] pt-4">
                <button
                  type="button"
                  onClick={openCourseDraftPreview}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  Preview Draft
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCourseModal(false)}
                    className="rounded-full border border-[#D8E0FB] px-5 py-2.5 text-sm font-semibold text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingCourse}
                    className="rounded-full bg-[#2546F0] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1A35C9] disabled:opacity-60"
                  >
                    {savingCourse ? "Saving..." : "Save Course"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* BLOG POST MODAL */}
      {showPostModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingPost ? "Edit Blog Post" : "New Blog Post"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E9EEFF] pb-4">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                {editingPost ? "Edit Blog Post" : "Create Blog Post"}
              </h2>
              <button
                type="button"
                onClick={() => setShowPostModal(false)}
                aria-label="Close blog modal"
                className="rounded-full p-2 text-slate-500 hover:bg-[#F4F6FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={savePost} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Article Title
                  </label>
                  <input
                    required
                    value={pTitle}
                    onChange={(e) => {
                      setPTitle(e.target.value);
                      if (!editingPost) setPSlug(slugify(e.target.value));
                    }}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Slug</label>
                  <input
                    required
                    value={pSlug}
                    onChange={(e) => setPSlug(slugify(e.target.value))}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Category
                  </label>
                  <input
                    required
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Author</label>
                  <input
                    required
                    value={pAuthor}
                    onChange={(e) => setPAuthor(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                    Read Time
                  </label>
                  <input
                    required
                    value={pReadTime}
                    onChange={(e) => setPReadTime(e.target.value)}
                    className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">Excerpt</label>
                <textarea
                  required
                  rows={2}
                  value={pExcerpt}
                  onChange={(e) => setPExcerpt(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F172A]">
                  Article Body (separate paragraphs with a blank line)
                </label>
                <textarea
                  required
                  rows={6}
                  value={pContent}
                  onChange={(e) => setPContent(e.target.value)}
                  className="w-full rounded-xl border border-[#D8E0FB] px-3.5 py-2.5 text-sm"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                <input
                  type="checkbox"
                  checked={pPublished}
                  onChange={(e) => setPPublished(e.target.checked)}
                />
                Publish on website
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EEFF] pt-4">
                <button
                  type="button"
                  onClick={openPostDraftPreview}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E0FB] bg-[#F4F6FF] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#2546F0] hover:text-[#2546F0]"
                >
                  <Monitor className="h-4 w-4" aria-hidden="true" />
                  Preview Draft
                </button>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPostModal(false)}
                    className="rounded-full border border-[#D8E0FB] px-5 py-2.5 text-sm font-semibold text-[#0F172A]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingPost}
                    className="rounded-full bg-[#2546F0] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1A35C9] disabled:opacity-60"
                  >
                    {savingPost ? "Saving..." : "Save Post"}
                  </button>
                </div>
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
          aria-label={`Confirm delete ${deleteTarget.kind}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  Delete {deleteTarget.kind === "course" ? "Course" : "Blog Post"}?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Are you sure you want to permanently delete{" "}
                  <strong className="text-[#0F172A]">{deleteTarget.title}</strong>?
                  {deleteTarget.kind === "course"
                    ? " Existing student enquiries will be kept."
                    : " This action cannot be undone."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                aria-label="Close delete confirmation"
                className="rounded-full p-1.5 text-slate-500 hover:bg-[#F4F6FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#D8E0FB] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F4F6FF]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PREVIEW MODAL */}
      {previewTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            previewTarget.kind === "course" ? "Course Preview" : "Blog Post Preview"
          }
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          onMouseDown={(e) => e.target === e.currentTarget && setPreviewTarget(null)}
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-[#F4F6FF] shadow-2xl">
            {/* Preview Topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E0FB] bg-white px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9EEFF] px-3 py-1 text-xs font-semibold text-[#2546F0]">
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  {previewTarget.kind === "course" ? "Course Preview" : "Blog Post Preview"}
                </span>
                {previewTarget.isUnsavedDraft && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    Unsaved Draft
                  </span>
                )}
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    (
                      previewTarget.kind === "course"
                        ? previewTarget.course.isPublished
                        : previewTarget.post.isPublished
                    )
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {previewTarget.kind === "course"
                    ? previewTarget.course.isPublished
                      ? "Visible on Site"
                      : "Hidden"
                    : previewTarget.post.isPublished
                      ? "Published"
                      : "Draft"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {!previewTarget.isUnsavedDraft &&
                  (previewTarget.kind === "course"
                    ? previewTarget.course.isPublished
                    : previewTarget.post.isPublished) && (
                    <a
                      href={
                        previewTarget.kind === "course"
                          ? `/courses/${previewTarget.course.slug}`
                          : `/blog/${previewTarget.post.slug}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2546F0] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1A35C9]"
                    >
                      Open Live Page
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                {!previewTarget.isUnsavedDraft && (
                  <button
                    type="button"
                    onClick={() => {
                      if (previewTarget.kind === "course") {
                        openEditCourseModal(previewTarget.course);
                      } else {
                        openEditPostModal(previewTarget.post);
                      }
                      setPreviewTarget(null);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D8E0FB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#2546F0]"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewTarget(null)}
                  aria-label="Close preview"
                  className="rounded-full p-2 text-slate-500 hover:bg-[#F4F6FF]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Preview Body */}
            <div className="overflow-y-auto p-6 sm:p-8">
              {previewTarget.kind === "course" ? (
                <div className="space-y-6">
                  <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6 sm:p-8">
                    {previewTarget.course.imageUrl && (
                      <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]">
                        <Image
                          src={previewTarget.course.imageUrl}
                          alt={previewTarget.course.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#E9EEFF] px-3.5 py-1 text-xs font-semibold text-[#2546F0]">
                        {previewTarget.course.categoryName}
                      </span>
                      {previewTarget.course.badge && (
                        <span className="rounded-full bg-sky-100 px-3.5 py-1 text-xs font-semibold text-sky-800">
                          {previewTarget.course.badge}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                      {previewTarget.course.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[#2546F0]">
                      /courses/{previewTarget.course.slug}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {previewTarget.course.description}
                    </p>

                    <div className="mt-6 grid gap-4 rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/80 p-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            Duration
                          </p>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {previewTarget.course.duration}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        {previewTarget.course.mode === "ONLINE" ? (
                          <Laptop className="mt-0.5 h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                        ) : (
                          <MapPin className="mt-0.5 h-4 w-4 text-[#2546F0]" aria-hidden="true" />
                        )}
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            Mode
                          </p>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {previewTarget.course.mode === "ONLINE"
                              ? "Online Live"
                              : previewTarget.course.mode === "CLASSROOM"
                                ? "Classroom (Mohali)"
                                : "Online + Classroom"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <IndianRupee
                          className="mt-0.5 h-4 w-4 text-[#2546F0]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            Fee
                          </p>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {previewTarget.course.fee}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <GraduationCap
                          className="mt-0.5 h-4 w-4 text-[#2546F0]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                            Level
                          </p>
                          <p className="font-display text-sm font-bold text-[#0F172A]">
                            {previewTarget.course.level}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      What learners will build
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {previewTarget.course.outcomes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2546F0]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6">
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      Course Syllabus
                    </h3>
                    <div className="mt-4 space-y-3">
                      {previewTarget.course.syllabus.map((mod) => (
                        <div
                          key={mod.module}
                          className="rounded-2xl border border-[#D8E0FB] bg-[#F4F6FF]/60 p-4"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-[#2546F0]">
                            {mod.module}
                          </p>
                          <h4 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                            {mod.title}
                          </h4>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#475569]">
                            {mod.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2546F0]"
                                  aria-hidden="true"
                                />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="rounded-3xl border border-[#D8E0FB] bg-white p-6 sm:p-8">
                    <span className="rounded-full bg-[#E9EEFF] px-3.5 py-1 text-xs font-semibold text-[#2546F0]">
                      {previewTarget.post.category}
                    </span>
                    <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                      {previewTarget.post.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[#2546F0]">
                      /blog/{previewTarget.post.slug}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-[#475569]">
                      {previewTarget.post.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#E9EEFF] pt-4 text-xs text-[#475569]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                        <User className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                        {previewTarget.post.authorName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                        {new Date(previewTarget.post.publishedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#2546F0]" aria-hidden="true" />
                        {previewTarget.post.readTime}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 rounded-3xl border border-[#D8E0FB] bg-white p-6 text-sm leading-relaxed text-[#1E293B] sm:p-8 sm:text-base">
                    {previewTarget.post.content
                      .split(/\n\n+/)
                      .map((p) => p.trim())
                      .filter(Boolean)
                      .map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
