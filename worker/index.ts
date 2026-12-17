import {
  BookingError,
  checkBookingEligibility,
  confirmBooking,
  getAvailableSlots,
  type BookingEnv,
  type ConfirmBookingInput,
} from "../src/lib/bookingEngine";

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}

function handleError(err: unknown): Response {
  if (err instanceof BookingError) {
    return jsonResponse({ error: err.message }, err.status);
  }
  const message =
    err instanceof Error ? err.message : "Unexpected booking server error.";
  return jsonResponse({ error: message }, 500);
}

const worker = {
  async fetch(request: Request, env: BookingEnv): Promise<Response> {
    if (request.method === "OPTIONS") {
      return jsonResponse({ ok: true }, 204);
    }

    const url = new URL(request.url);
    const { pathname, searchParams } = url;

    try {
      if (request.method === "GET" && pathname === "/api/booking/slots") {
        const date = searchParams.get("date") || "";
        const data = await getAvailableSlots(env, date);
        return jsonResponse(data, 200);
      }

      if (
        request.method === "POST" &&
        pathname === "/api/booking/check-eligibility"
      ) {
        const body = (await request.json()) as { phone?: string };
        const data = await checkBookingEligibility(env, body.phone || "");
        return jsonResponse(data, 200);
      }

      if (request.method === "POST" && pathname === "/api/booking/confirm") {
        const body = (await request.json()) as ConfirmBookingInput;
        const data = await confirmBooking(env, body);
        return jsonResponse(data, 200);
      }

      return jsonResponse({ error: "Not found" }, 404);
    } catch (err) {
      return handleError(err);
    }
  },
};

export default worker;
