import { NextResponse } from "next/server";
import { z } from "zod";
import { ProjectStatus } from "@prisma/client";
import { getAdminSession, hasRole } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

const createProjectSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  location: z.string().min(2),
  scale: z.string().min(1),
  statusLabel: z.string().min(2),
  status: z.nativeEnum(ProjectStatus).default(ProjectStatus.ONGOING),
  summary: z.string().min(5),
  description: z.string().min(5),
  imageUrl: z.string().min(1),
  categoryId: z.string().min(1),
  isPublished: z.boolean().default(true),
  requiresConfirmation: z.boolean().default(false),
});

export async function GET() {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "EDITOR", "INVESTOR_RELATIONS"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const [projects, categories] = await Promise.all([
    prisma.project.findMany({
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.projectCategory.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return NextResponse.json({ projects, categories });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json();
  const parsed = createProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data" },
      { status: 400 }
    );
  }

  const project = await prisma.project.create({
    data: {
      ...parsed.data,
      highlights: [],
      galleryImages: [parsed.data.imageUrl],
    },
  });

  return NextResponse.json({ project }, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "EDITOR"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json();
  if (!body.id || typeof body.id !== "string") {
    return NextResponse.json({ error: "Project ID required" }, { status: 400 });
  }

  const project = await prisma.project.update({
    where: { id: body.id },
    data: {
      ...(typeof body.isPublished === "boolean" && { isPublished: body.isPublished }),
      ...(typeof body.statusLabel === "string" && { statusLabel: body.statusLabel }),
      ...(typeof body.name === "string" && { name: body.name }),
      ...(typeof body.location === "string" && { location: body.location }),
      ...(typeof body.scale === "string" && { scale: body.scale }),
    },
  });

  return NextResponse.json({ project });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Project ID required" }, { status: 400 });
  }

  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
