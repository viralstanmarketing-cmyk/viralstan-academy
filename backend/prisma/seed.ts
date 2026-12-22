import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient, type Prisma } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { seedCategories, seedCourses, seedPosts } from "../src/lib/seed-data";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL must be set before running prisma/seed.ts");
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    console.log("Seeding categories...");
    const categoryIdBySlug = new Map<string, string>();

    for (const cat of seedCategories) {
      const record = await prisma.category.upsert({
        where: { slug: cat.slug },
        update: {
          name: cat.name,
          shortLabel: cat.shortLabel,
          description: cat.description,
          order: cat.order,
          isPublished: cat.isPublished,
        },
        create: {
          slug: cat.slug,
          name: cat.name,
          shortLabel: cat.shortLabel,
          description: cat.description,
          order: cat.order,
          isPublished: cat.isPublished,
        },
      });
      categoryIdBySlug.set(cat.slug, record.id);
    }

    console.log(`Seeding ${seedCourses.length} courses...`);
    for (const course of seedCourses) {
      const categoryId = categoryIdBySlug.get(course.categorySlug);
      if (!categoryId) {
        throw new Error(`Missing category for slug: ${course.categorySlug}`);
      }

      await prisma.course.upsert({
        where: { slug: course.slug },
        update: {
          title: course.title,
          shortSummary: course.shortSummary,
          description: course.description,
          categoryId,
          duration: course.duration,
          mode: course.mode,
          fee: course.fee,
          level: course.level,
          badge: course.badge,
          outcomes: course.outcomes as unknown as Prisma.InputJsonValue,
          syllabus: course.syllabus as unknown as Prisma.InputJsonValue,
          faqs: course.faqs as unknown as Prisma.InputJsonValue,
          isFeatured: course.isFeatured,
          isPublished: course.isPublished,
          order: course.order,
        },
        create: {
          slug: course.slug,
          title: course.title,
          shortSummary: course.shortSummary,
          description: course.description,
          categoryId,
          duration: course.duration,
          mode: course.mode,
          fee: course.fee,
          level: course.level,
          badge: course.badge,
          outcomes: course.outcomes as unknown as Prisma.InputJsonValue,
          syllabus: course.syllabus as unknown as Prisma.InputJsonValue,
          faqs: course.faqs as unknown as Prisma.InputJsonValue,
          isFeatured: course.isFeatured,
          isPublished: course.isPublished,
          order: course.order,
        },
      });
    }

    console.log(`Seeding ${seedPosts.length} blog posts...`);
    for (const post of seedPosts) {
      await prisma.post.upsert({
        where: { slug: post.slug },
        update: {
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category,
          authorName: post.authorName,
          readTime: post.readTime,
          isPublished: post.isPublished,
          publishedAt: new Date(post.publishedAt),
        },
        create: {
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category,
          authorName: post.authorName,
          readTime: post.readTime,
          isPublished: post.isPublished,
          publishedAt: new Date(post.publishedAt),
        },
      });
    }

    const adminEmail = (
      process.env.ADMIN_SEED_EMAIL || "admin@viralstanacademy.com"
    ).toLowerCase();
    const adminPassword =
      process.env.ADMIN_SEED_PASSWORD || "ChangeMeBeforeLaunch!2026";
    const adminName = process.env.ADMIN_SEED_NAME || "Academy Admin";
    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {
        name: adminName,
        passwordHash,
      },
      create: {
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: "ADMIN",
      },
    });

    console.log(`Seed complete. Admin user ready: ${adminEmail}`);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
