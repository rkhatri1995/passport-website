import { NextRequest } from "next/server";
import { getAvailableSlots } from "@/lib/bookingEngine";
import { handleBookingRoute } from "@/lib/bookingApi";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") || "";
  return handleBookingRoute(
    `/api/booking/slots?date=${encodeURIComponent(date)}`,
    { method: "GET" },
    (env) => getAvailableSlots(env, date)
  );
}
