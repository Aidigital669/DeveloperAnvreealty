import { PrismaClient, ProjectStatus, UserRole } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import bcrypt from "bcryptjs";
import {
  BUSINESS_VERTICALS,
  INITIAL_INSIGHTS,
  PROJECTS_PORTFOLIO,
} from "../src/lib/data";

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://anv_user:change_me_in_production@localhost:5432/anv_reealty?schema=public";
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function mapStatus(status: string): ProjectStatus {
  switch (status.toLowerCase()) {
    case "ongoing":
      return ProjectStatus.ONGOING;
    case "upcoming":
      return ProjectStatus.UPCOMING;
    case "completed":
      return ProjectStatus.COMPLETED;
    case "to be confirmed":
      return ProjectStatus.TO_BE_CONFIRMED;
    default:
      return ProjectStatus.AS_PER_PROJECT;
  }
}

async function main() {
  const adminEmail = process.env.ADMIN_SEED_EMAIL || "admin@anvreealty.com";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "ChangeMe@2026!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "ANV Administrator",
      passwordHash,
      role: UserRole.ADMIN,
      isActive: true,
    },
  });

  const categories = [
    { name: "Residential", slug: "residential", sortOrder: 1 },
    { name: "Commercial", slug: "commercial", sortOrder: 2 },
    { name: "Industrial", slug: "industrial", sortOrder: 3 },
    { name: "Plotting", slug: "plotting", sortOrder: 4 },
    { name: "Redevelopment", slug: "redevelopment", sortOrder: 5 },
    { name: "Healthcare", slug: "healthcare", sortOrder: 6 },
  ];

  const categoryMap = new Map<string, string>();
  for (const cat of categories) {
    const record = await prisma.projectCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: cat.sortOrder },
      create: cat,
    });
    categoryMap.set(cat.name, record.id);
  }

  for (let i = 0; i < PROJECTS_PORTFOLIO.length; i++) {
    const p = PROJECTS_PORTFOLIO[i];
    const categoryId = categoryMap.get(p.category);
    if (!categoryId) continue;

    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        location: p.location,
        scale: p.scale,
        status: mapStatus(p.status),
        statusLabel: p.status,
        summary: p.summary,
        description: p.description,
        highlights: p.highlights,
        imageUrl: p.imageUrl,
        requiresConfirmation: Boolean(p.requiresConfirmation),
        categoryId,
        sortOrder: i + 1,
      },
      create: {
        slug: p.slug,
        name: p.name,
        location: p.location,
        scale: p.scale,
        status: mapStatus(p.status),
        statusLabel: p.status,
        summary: p.summary,
        description: p.description,
        highlights: p.highlights,
        imageUrl: p.imageUrl,
        galleryImages: [p.imageUrl],
        requiresConfirmation: Boolean(p.requiresConfirmation),
        isPublished: true,
        isFeatured: i < 4,
        categoryId,
        sortOrder: i + 1,
      },
    });
  }

  for (let i = 0; i < BUSINESS_VERTICALS.length; i++) {
    const v = BUSINESS_VERTICALS[i];
    await prisma.businessVertical.upsert({
      where: { slug: v.slug },
      update: {
        title: v.title,
        subtitle: v.subtitle,
        description: v.description,
        imageUrl: v.imageUrl,
        href: v.href,
        sortOrder: i + 1,
      },
      create: {
        slug: v.slug,
        title: v.title,
        subtitle: v.subtitle,
        description: v.description,
        imageUrl: v.imageUrl,
        href: v.href,
        sortOrder: i + 1,
        isPublished: true,
      },
    });
  }

  for (const article of INITIAL_INSIGHTS) {
    await prisma.insightArticle.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        slug: article.slug,
        title: article.title,
        category: article.category,
        excerpt: article.excerpt,
        content: article.content.join("\n\n"),
        imageUrl: article.imageUrl,
        readTime: article.readTime,
        isPublished: true,
        publishedAt: new Date(article.publishedAt),
      },
    });
  }

  console.log("Seeded ANV REEALTY database successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
