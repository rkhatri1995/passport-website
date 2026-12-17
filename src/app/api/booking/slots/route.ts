import { NextRequest, NextResponse } from "next/server";
import { BookingError, getAvailableSlots } from "@/lib/bookingEngine";
import { getLocalBookingEnv } from "@/lib/localBookingStore";

export async function GET(req: NextRequest) {
  try {
    const date = req.nextUrl.searchParams.get("date") || "";
    const workerUrl = process.env.BOOKING_WORKER_URL;

    if (workerUrl) {
      const res = await fetch(
        `${workerUrl.replace(/\/$/, "")}/api/booking/slots?date=${encodeURIComponent(date)}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      return NextResponse.json(data, { status: res.status });
    }

    const data = await getAvailableSlots(getLocalBookingEnv(), date);
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    if (err instanceof BookingError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const message =
      err instanceof Error ? err.message : "Failed to load booking slots.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
