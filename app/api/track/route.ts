import { NextResponse } from "next/server";
import { trackSchema } from "@/lib/validators";

type TrackingEvent = {
  time: string;
  location: string;
  event: string;
};

type TrackingResult = {
  trackingNumber: string;
  status: string;
  estimatedDelivery: string;
  timeline: TrackingEvent[];
};

const locations = [
  "Cincinnati, OH",
  "Leipzig, DE",
  "Brussels, BE",
  "New York, NY",
  "Chicago, IL",
  "Frankfurt, DE",
] as const;

const statuses = [
  "Label created",
  "Picked up",
  "In transit",
  "Customs clearance completed",
  "Arrived at delivery facility",
  "Out for delivery",
  "Delivered",
] as const;

function normalizeTrackingNumbers(input: string): string[] {
  return input
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean)
    .slice(0, 10);
}

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function generateTimeline(seed: number): TrackingEvent[] {
  const eventCount = 4 + (seed % 3);
  const timeline: TrackingEvent[] = [];

  for (let i = 0; i < eventCount; i += 1) {
    const statusIndex = Math.min(i + 1, statuses.length - 1);
    const location = locations[(seed + i) % locations.length];
    const hour = String((8 + i * 3) % 24).padStart(2, "0");
    const minute = String((12 + i * 7) % 60).padStart(2, "0");

    timeline.push({
      time: `${hour}:${minute}`,
      location,
      event: statuses[statusIndex],
    });
  }

  return timeline.reverse();
}

function generateTrackingResult(trackingNumber: string): TrackingResult {
  const seed = hashString(trackingNumber);
  const timeline = generateTimeline(seed);
  const currentEvent = timeline[0]?.event ?? "In transit";

  const estimatedDelivery =
    currentEvent === "Delivered"
      ? "Delivered"
      : currentEvent === "Out for delivery"
      ? "Today by 18:00"
      : "Next business day";

  return {
    trackingNumber,
    status: currentEvent,
    estimatedDelivery,
    timeline,
  };
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = trackSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Invalid request payload.", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const trackingNumbers = normalizeTrackingNumbers(parsed.data.trackingNumbers);

    if (trackingNumbers.length === 0) {
      return NextResponse.json(
        { message: "Provide at least one tracking number." },
        { status: 400 }
      );
    }

    const results = trackingNumbers.map((trackingNumber) =>
      generateTrackingResult(trackingNumber)
    );

    return NextResponse.json({ results }, { status: 200 });
  } catch (error) {
    console.error("POST /api/track error:", error);
    return NextResponse.json(
      { message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
