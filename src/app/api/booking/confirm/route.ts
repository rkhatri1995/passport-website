import { NextRequest } from "next/server";
import { confirmBooking, type ConfirmBookingInput } from "@/lib/bookingEngine";
import { handleBookingRoute } from "@/lib/bookingApi";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  return handleBookingRoute<ConfirmBookingInput>(
    "/api/booking/confirm",
    { method: "POST", req },
    (env, body) => confirmBooking(env, body)
  );
}
