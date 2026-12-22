import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getAdminOverview, getAdminSessionFromCookies } from "@/lib/api-client";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminDashboardLoader() {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const [user, data] = await Promise.all([
    getAdminSessionFromCookies(cookieHeader),
    getAdminOverview(cookieHeader),
  ]);

  if (!user || !data) {
    redirect("/admin/login");
  }

  return (
    <AdminDashboardClient
      adminName={user.name || "Academy Staff"}
      adminEmail={user.email || ""}
      databaseConnected={data.databaseConnected}
      initialCategories={data.categories}
      initialCourses={data.courses}
      initialEnquiries={data.enquiries}
      initialPosts={data.posts}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F6FF] text-sm font-medium text-[#475569]">
          Loading Viralstan Academy Admin...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
