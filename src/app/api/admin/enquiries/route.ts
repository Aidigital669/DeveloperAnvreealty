import { NextResponse } from "next/server";
import { EnquiryStatus } from "@prisma/client";
import { getAdminSession, hasRole } from "@/lib/auth";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";

function toCsvRow(values: (string | null | undefined)[]): string {
  return values
    .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
    .join(",");
}

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "INVESTOR_RELATIONS", "EDITOR"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || "all";
  const format = searchParams.get("format");

  const [investor, general, partnership] = await Promise.all([
    prisma.investorEnquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.generalEnquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.partnershipEnquiry.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  if (format === "csv") {
    let csv = "";
    if (type === "investor") {
      csv = [
        toCsvRow([
          "ID",
          "Full Name",
          "Email",
          "Mobile",
          "Investor Category",
          "Indicative Range",
          "Preferred Category",
          "Horizon",
          "Status",
          "Created At",
        ]),
        ...investor.map((r) =>
          toCsvRow([
            r.id,
            r.fullName,
            r.email,
            r.mobile,
            r.investorCategory,
            r.indicativeRange,
            r.preferredCategory,
            r.investmentHorizon,
            r.status,
            r.createdAt.toISOString(),
          ])
        ),
      ].join("\n");
    } else if (type === "partnership") {
      csv = [
        toCsvRow([
          "ID",
          "Name",
          "Organization",
          "Email",
          "Mobile",
          "Partner Type",
          "Location",
          "Status",
          "Created At",
        ]),
        ...partnership.map((r) =>
          toCsvRow([
            r.id,
            r.name,
            r.organization,
            r.email,
            r.mobile,
            r.partnerType,
            r.location,
            r.status,
            r.createdAt.toISOString(),
          ])
        ),
      ].join("\n");
    } else {
      csv = [
        toCsvRow([
          "ID",
          "Name",
          "Email",
          "Mobile",
          "Enquiry Type",
          "Message",
          "Status",
          "Created At",
        ]),
        ...general.map((r) =>
          toCsvRow([
            r.id,
            r.name,
            r.email,
            r.mobile,
            r.enquiryType,
            r.message,
            r.status,
            r.createdAt.toISOString(),
          ])
        ),
      ].join("\n");
    }

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="anv-${type}-enquiries.csv"`,
      },
    });
  }

  return NextResponse.json({ investor, general, partnership });
}

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["ADMIN", "INVESTOR_RELATIONS"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json();
  const { kind, id, status } = body as {
    kind: "investor" | "general" | "partnership";
    id: string;
    status: EnquiryStatus;
  };

  if (!id || !Object.values(EnquiryStatus).includes(status)) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  if (kind === "investor") {
    const updated = await prisma.investorEnquiry.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json({ updated });
  }
  if (kind === "partnership") {
    const updated = await prisma.partnershipEnquiry.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json({ updated });
  }

  const updated = await prisma.generalEnquiry.update({
    where: { id },
    data: { status },
  });
  return NextResponse.json({ updated });
}
