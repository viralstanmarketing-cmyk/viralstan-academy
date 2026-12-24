import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { getPublicCourses } from "@/lib/api-client";

async function NavbarWithCourses() {
  const courses = await getPublicCourses();
  return <Navbar courses={courses.map((c) => ({ id: c.id, title: c.title }))} />;
}

export function SiteNavbar() {
  return (
    <Suspense fallback={<Navbar />}>
      <NavbarWithCourses />
    </Suspense>
  );
}
