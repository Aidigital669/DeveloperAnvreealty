import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  let dbConnected = false;

  if (dbConfigured) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    status: "ok",
    service: "anv-reealty-web",
    database: {
      configured: dbConfigured,
      connected: dbConnected,
    },
    timestamp: new Date().toISOString(),
  });
}
