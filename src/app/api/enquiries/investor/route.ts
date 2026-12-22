import { NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { dispatchEnquiryNotifications } from "@/lib/notifications";

const investorSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Valid email address is required"),
  mobile: z.string().trim().min(8, "Valid mobile number is required"),
  investorCategory: z.string().trim().min(2),
  indicativeRange: z.string().trim().min(2),
  preferredCategory: z.string().trim().min(2),
  investmentHorizon: z.string().trim().min(2),
  message: z.string().trim().max(2000).optional().default(""),
  acceptedDisclaimer: z.literal(true, {
    error: "You must acknowledge the regulatory disclaimer",
  }),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = investorSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid investor enquiry submission.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceId = `ANV-INV-${Date.now().toString(36).toUpperCase()}`;

    if (isDatabaseConfigured()) {
      try {
        const record = await prisma.investorEnquiry.create({
          data: {
            fullName: data.fullName,
            email: data.email,
            mobile: data.mobile,
            investorCategory: data.investorCategory,
            indicativeRange: data.indicativeRange,
            preferredCategory: data.preferredCategory,
            investmentHorizon: data.investmentHorizon,
            message: data.message || null,
            acceptedDisclaimer: true,
          },
        });

        await dispatchEnquiryNotifications({
          type: "INVESTOR",
          referenceId: record.id,
          senderName: data.fullName,
          senderEmail: data.email,
          senderMobile: data.mobile,
          subject: `${data.investorCategory} • ${data.preferredCategory}`,
          summary: `${data.indicativeRange} | Horizon: ${data.investmentHorizon}`,
        });

        return NextResponse.json(
          {
            success: true,
            persisted: true,
            referenceId: record.id,
            message:
              "Your Investor Corridor profile has been securely recorded. Our investment desk will review and connect with you.",
          },
          { status: 201 }
        );
      } catch (dbErr) {
        console.error("Database error saving investor enquiry:", dbErr);
        return NextResponse.json(
          {
            error:
              "Database service is currently unavailable. Please call +91 97661 37115 directly.",
          },
          { status: 503 }
        );
      }
    }

    // Integration-ready response when DATABASE_URL is not yet configured
    return NextResponse.json(
      {
        success: true,
        persisted: false,
        referenceId,
        mode: "integration-ready",
        message: `Enquiry validated (Ref: ${referenceId}). Backend database persistence is in integration-ready mode until DATABASE_URL is configured; you may also reach us directly at +91 97661 37115.`,
      },
      { status: 202 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
