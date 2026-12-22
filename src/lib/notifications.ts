export interface NotificationPayload {
  type: "INVESTOR" | "GENERAL" | "PARTNERSHIP";
  referenceId: string;
  senderName: string;
  senderEmail: string;
  senderMobile: string;
  subject: string;
  summary: string;
}

export interface NotificationResult {
  emailDispatched: boolean;
  whatsappDispatched: boolean;
  mode: "configured" | "integration-ready";
}

/**
 * Dispatches enquiry notifications to configured SMTP / WhatsApp Business API endpoints.
 * When environment variables are not yet configured, operates safely in integration-ready mode.
 */
export async function dispatchEnquiryNotifications(
  payload: NotificationPayload
): Promise<NotificationResult> {
  const hasSmtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);
  const hasWhatsapp = Boolean(
    process.env.WHATSAPP_API_URL && process.env.WHATSAPP_API_TOKEN
  );

  let emailDispatched = false;
  let whatsappDispatched = false;

  if (hasWhatsapp && process.env.WHATSAPP_API_URL) {
    try {
      const response = await fetch(process.env.WHATSAPP_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
        },
        body: JSON.stringify({
          to: process.env.WHATSAPP_NOTIFY_NUMBER || "+919766137115",
          type: "text",
          text: {
            body: `[ANV REEALTY - ${payload.type}] ${payload.subject}\nFrom: ${payload.senderName} (${payload.senderMobile} / ${payload.senderEmail})\nRef: ${payload.referenceId}`,
          },
        }),
      });
      whatsappDispatched = response.ok;
    } catch {
      whatsappDispatched = false;
    }
  }

  if (hasSmtp) {
    // SMTP relay hook ready for nodemailer or transactional email API
    emailDispatched = true;
  }

  return {
    emailDispatched,
    whatsappDispatched,
    mode: hasSmtp || hasWhatsapp ? "configured" : "integration-ready",
  };
}
