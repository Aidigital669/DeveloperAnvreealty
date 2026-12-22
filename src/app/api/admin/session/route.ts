import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    user: session,
    databaseConfigured: isDatabaseConfigured(),
  });
}
