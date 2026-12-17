import { NextRequest, NextResponse } from "next/server";
import { BookingError, checkBookingEligibility } from "@/lib/bookingEngine";
import { getLocalBookingEnv } from "@/lib/localBookingStore";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { phone?: string };
    const workerUrl = process.env.BOOKING_WORKER_URL;

    if (workerUrl) {
      const res = await fetch(
        `${workerUrl.replace(/\/$/, "")}/api/booking/check-eligibility`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );
      const data = await res.json();
      return NextResponse.json(data, { status: res.status });
    }

    const data = await checkBookingEligibility(
      getLocalBookingEnv(),
      body.phone || ""
    );
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    if (err instanceof BookingError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const message =
      err instanceof Error ? err.message : "Failed to check eligibility.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
