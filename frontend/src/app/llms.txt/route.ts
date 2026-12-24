import { getPublicCourses, getPublicPosts } from "@/lib/api-client";
import { siteConfig } from "@/lib/site-config";

/** /llms.txt — concise, machine-readable site guide for LLM crawlers (optional standard). */
export async function GET() {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  const [courses, posts] = await Promise.all([getPublicCourses(), getPublicPosts()]);
  const { contact } = siteConfig;

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} is a practical training institute in Mohali, Punjab, India, offering ${contact.teachingModes.toLowerCase()}. Parent brand: ${siteConfig.parentBrandUrl}.`,
    "",
    "## Key pages",
    `- [Courses](${base}/courses): Full course catalog with fees, duration and mode`,
    `- [About & Trainers](${base}/about): Teaching approach and mentors`,
    `- [Contact & Admissions](${base}/contact): Enquiry form, phone, WhatsApp, map`,
    `- [Blog](${base}/blog): Career guides and playbooks`,
    `- [Editorial Policy](${base}/editorial-policy): How content is written and updated`,
    `- [Privacy Policy](${base}/privacy-policy)`,
    `- [Terms](${base}/terms)`,
    `- [Refund Policy](${base}/refund-policy)`,
    "",
    "## Courses",
    ...courses.map((c) => `- [${c.title}](${base}/courses/${c.slug}): ${c.shortSummary}`),
    "",
    "## Articles",
    ...posts.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`),
    "",
    "## Contact",
    `- Address: ${contact.addressLine1} ${contact.addressLine2}`,
    `- Phone: ${contact.phoneDisplay}`,
    `- Email: ${contact.email}`,
    `- Hours: ${contact.timings}`,
    "",
    `Full content: ${base}/llms-full.txt`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
