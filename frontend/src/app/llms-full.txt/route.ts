import { getPublicCourses, getPublicPosts } from "@/lib/api-client";
import { siteConfig } from "@/lib/site-config";

/** /llms-full.txt — expanded plain-text dump of courses and articles (experimental). */
export async function GET() {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  const [courses, posts] = await Promise.all([getPublicCourses(), getPublicPosts()]);

  const out: string[] = [`# ${siteConfig.name} — full content`, "", siteConfig.description, ""];

  out.push("# Courses", "");
  for (const c of courses) {
    out.push(
      `## ${c.title}`,
      `URL: ${base}/courses/${c.slug}`,
      `Category: ${c.categoryName} | Level: ${c.level} | Duration: ${c.duration} | Mode: ${c.mode} | Fee: ${c.fee}`,
      "",
      c.description || c.shortSummary,
      "",
    );
    if (c.outcomes.length) out.push("Outcomes:", ...c.outcomes.map((o) => `- ${o}`), "");
    if (c.syllabus.length) {
      out.push("Syllabus:");
      for (const m of c.syllabus) out.push(`- ${m.module}: ${m.title} (${m.topics.join("; ")})`);
      out.push("");
    }
    if (c.faqs.length) {
      out.push("FAQs:");
      for (const f of c.faqs) out.push(`Q: ${f.question}`, `A: ${f.answer}`);
      out.push("");
    }
  }

  out.push("# Articles", "");
  for (const p of posts) {
    out.push(
      `## ${p.title}`,
      `URL: ${base}/blog/${p.slug}`,
      `Author: ${p.authorName} | Published: ${p.publishedAt} | Updated: ${p.updatedAt}`,
      "",
      p.content,
      "",
    );
  }

  return new Response(out.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
