import { NextResponse } from "next/server";
import { getAdminSession, hasRole } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "EDITOR", "INVESTOR_RELATIONS"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const [verticals, insights, media, seoSettings] = await Promise.all([
    prisma.businessVertical.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.insightArticle.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.seoSetting.findMany({ orderBy: { routePath: "asc" } }),
  ]);

  return NextResponse.json({ verticals, insights, media, seoSettings });
}
