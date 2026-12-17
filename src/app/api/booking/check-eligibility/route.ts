import { NextRequest } from "next/server";
import { checkBookingEligibility } from "@/lib/bookingEngine";
import { handleBookingRoute } from "@/lib/bookingApi";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  return handleBookingRoute<{ phone?: string }>(
    "/api/booking/check-eligibility",
    { method: "POST", req },
    (env, body) => checkBookingEligibility(env, body.phone || "")
  );
}
