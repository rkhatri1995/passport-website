import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  BookingError,
  type BookingEnv,
  type D1DatabaseLike,
} from "@/lib/bookingEngine";

interface RuntimeCloudflareEnv {
  ASSETS?: unknown;
  BOOKING_WORKER_URL?: string;
  DB?: D1DatabaseLike;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_REFRESH_TOKEN?: string;
  GOOGLE_CALENDAR_ID?: string;
  WHATSAPP_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

async function getSafeCloudflareEnv(): Promise<RuntimeCloudflareEnv | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env ?? null) as RuntimeCloudflareEnv | null;
  } catch {
    return null;
  }
}

function isWorkerRuntime(cfEnv: RuntimeCloudflareEnv | null): boolean {
  if (cfEnv?.ASSETS) return true;
  return (
    typeof (globalThis as Record<string, unknown>).WebSocketPair !== "undefined"
  );
}

/**
 * Handles booking route execution safely across Cloudflare Workers and local Node dev:
 * 1. Proxies to `BOOKING_WORKER_URL` when configured (Cloudflare env or process.env).
 * 2. Uses direct Cloudflare D1 binding (`env.DB`) if attached to the OpenNext Worker.
 * 3. Rejects local `.next/` filesystem writes inside Worker runtimes (503).
 * 4. Falls back to `localBookingStore` only during local Node.js development.
 */
export async function handleBookingRoute<TBody = undefined>(
  endpointPath: string,
  options: { method: "GET" } | { method: "POST"; req: NextRequest },
  localHandler: (env: BookingEnv, body: TBody) => Promise<unknown>
): Promise<NextResponse> {
  try {
    let parsedBody: TBody = undefined as TBody;
    if (options.method === "POST") {
      try {
        parsedBody = (await options.req.json()) as TBody;
      } catch {
        throw new BookingError("Invalid JSON request body.", 400);
      }
    }

    const cfEnv = await getSafeCloudflareEnv();
    const workerUrl = (
      cfEnv?.BOOKING_WORKER_URL ||
      process.env.BOOKING_WORKER_URL ||
      ""
    ).trim();

    if (workerUrl) {
      const targetUrl = `${workerUrl.replace(/\/$/, "")}${endpointPath}`;
      const res = await fetch(
        targetUrl,
        options.method === "GET"
          ? { method: "GET", cache: "no-store" }
          : {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(parsedBody),
            }
      );
      const text = await res.text();
      let data: unknown;
      try {
        data = JSON.parse(text);
      } catch {
        data = { error: text || `Upstream booking worker returned HTTP ${res.status}.` };
      }
      return NextResponse.json(data, { status: res.status });
    }

    if (cfEnv?.DB) {
      const directEnv: BookingEnv = {
        DB: cfEnv.DB,
        GOOGLE_CLIENT_ID:
          cfEnv.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET:
          cfEnv.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET,
        GOOGLE_REFRESH_TOKEN:
          cfEnv.GOOGLE_REFRESH_TOKEN || process.env.GOOGLE_REFRESH_TOKEN,
        GOOGLE_CALENDAR_ID:
          cfEnv.GOOGLE_CALENDAR_ID || process.env.GOOGLE_CALENDAR_ID,
        WHATSAPP_TOKEN: cfEnv.WHATSAPP_TOKEN || process.env.WHATSAPP_TOKEN,
        WHATSAPP_PHONE_NUMBER_ID:
          cfEnv.WHATSAPP_PHONE_NUMBER_ID ||
          process.env.WHATSAPP_PHONE_NUMBER_ID,
        RAZORPAY_KEY_SECRET:
          cfEnv.RAZORPAY_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET,
      };
      const data = await localHandler(directEnv, parsedBody);
      return NextResponse.json(data, { status: 200 });
    }

    if (isWorkerRuntime(cfEnv)) {
      throw new BookingError(
        "Booking backend is not configured on Cloudflare. Set BOOKING_WORKER_URL (or attach a D1 DB binding) in Worker environment settings.",
        503
      );
    }

    const { getLocalBookingEnv } = await import("@/lib/localBookingStore");
    const data = await localHandler(getLocalBookingEnv(), parsedBody);
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    if (err instanceof BookingError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    const message =
      err instanceof Error ? err.message : "Unexpected booking API error.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
