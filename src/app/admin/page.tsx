import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/prisma";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  const dbConfigured = isDatabaseConfigured();

  return (
    <AdminDashboardClient
      initialUser={session}
      databaseConfigured={dbConfigured}
    />
  );
}
