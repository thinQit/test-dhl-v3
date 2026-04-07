import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";

type ContactProviderPayload = {
  from: string;
  to: string;
  subject: string;
  text: string;
};

function buildPlainTextEmail(data: ReturnType<typeof contactSchema.parse>): string {
  return [
    "New DHL Express business quote request",
    `Full name: ${data.fullName}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone ?? "N/A"}`,
    `Ship from: ${data.shipFrom ?? "N/A"}`,
    `Ship to: ${data.shipTo ?? "N/A"}`,
    `Shipment type: ${data.shipmentType ?? "N/A"}`,
    `Typical weight: ${data.typicalWeight ?? "N/A"}`,
    `Average monthly shipments: ${data.avgMonthlyShipments}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}

async function sendViaWebhook(payload: ContactProviderPayload): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CONTACT_WEBHOOK_BEARER_TOKEN
        ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_BEARER_TOKEN}` }
        : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Webhook provider failed with status ${response.status}`);
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const inbox = process.env.CONTACT_INBOX_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;

    if (!inbox || !from) {
      return NextResponse.json(
        { ok: false, message: "Server email configuration is incomplete." },
        { status: 500 }
      );
    }

    const payload: ContactProviderPayload = {
      from,
      to: inbox,
      subject: `Quote request from ${parsed.data.company} (${parsed.data.fullName})`,
      text: buildPlainTextEmail(parsed.data),
    };

    await sendViaWebhook(payload);

    return NextResponse.json(
      { ok: true, message: "Quote request received. We'll respond within 1 business day." },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { ok: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
