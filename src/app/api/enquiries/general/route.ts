import { NextResponse } from "next/server";
import { z } from "zod";
import { isDatabaseConfigured, prisma } from "@/lib/prisma";
import { dispatchEnquiryNotifications } from "@/lib/notifications";

const generalSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  mobile: z.string().trim().min(8, "Valid mobile number is required"),
  email: z.string().trim().email("Valid email is required"),
  enquiryType: z.string().trim().min(2, "Enquiry type is required"),
  message: z.string().trim().min(5, "Please include a brief message").max(3000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = generalSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please verify all required fields.",
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceId = `ANV-GEN-${Date.now().toString(36).toUpperCase()}`;

    if (isDatabaseConfigured()) {
      try {
        const record = await prisma.generalEnquiry.create({
          data: {
            name: data.name,
            mobile: data.mobile,
            email: data.email,
            enquiryType: data.enquiryType,
            message: data.message,
          },
        });

        await dispatchEnquiryNotifications({
          type: "GENERAL",
          referenceId: record.id,
          senderName: data.name,
          senderEmail: data.email,
          senderMobile: data.mobile,
          subject: data.enquiryType,
          summary: data.message,
        });

        return NextResponse.json(
          {
            success: true,
            persisted: true,
            referenceId: record.id,
            message:
              "Thank you. Your enquiry has been recorded and routed to the appropriate ANV REEALTY desk.",
          },
          { status: 201 }
        );
      } catch (dbErr) {
        console.error("Database error saving general enquiry:", dbErr);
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
        message: `Enquiry validated (Ref: ${referenceId}). Backend database persistence is in integration-ready mode until DATABASE_URL is configured; please call +91 97661 37115 for immediate assistance.`,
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
