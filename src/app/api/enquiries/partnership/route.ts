import { NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { dispatchEnquiryNotifications } from "@/lib/notifications";

const partnershipSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  organization: z.string().trim().max(200).optional().default(""),
  email: z.string().trim().email("Valid email is required"),
  mobile: z.string().trim().min(8, "Valid mobile number is required"),
  partnerType: z.string().trim().min(2, "Partner category is required"),
  location: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(5, "Please include proposal details").max(3000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = partnershipSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please verify all required partnership fields.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceId = `ANV-PTR-${Date.now().toString(36).toUpperCase()}`;

    if (isDatabaseConfigured()) {
      try {
        const record = await prisma.partnershipEnquiry.create({
          data: {
            name: data.name,
            organization: data.organization || null,
            email: data.email,
            mobile: data.mobile,
            partnerType: data.partnerType,
            location: data.location || null,
            message: data.message,
          },
        });

        await dispatchEnquiryNotifications({
          type: "PARTNERSHIP",
          referenceId: record.id,
          senderName: data.name,
          senderEmail: data.email,
          senderMobile: data.mobile,
          subject: `${data.partnerType}${data.organization ? ` (${data.organization})` : ""}`,
          summary: data.message,
        });

        return NextResponse.json(
          {
            success: true,
            persisted: true,
            referenceId: record.id,
            message:
              "Your partnership proposal has been recorded. Our strategic partnerships team will review and connect.",
          },
          { status: 201 }
        );
      } catch (dbErr) {
        console.error("Database error saving partnership enquiry:", dbErr);
        return NextResponse.json(
          {
            error:
              "Database service is currently unavailable. Please call +91 97661 37115.",
          },
          { status: 503 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        persisted: false,
        referenceId,
        mode: "integration-ready",
        message: `Partnership proposal validated (Ref: ${referenceId}). Backend database persistence is in integration-ready mode until DATABASE_URL is configured; please call +91 97661 37115 for direct coordination.`,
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
