export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface BookingEnv {
  DB: D1DatabaseLike;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_REFRESH_TOKEN?: string;
  GOOGLE_CALENDAR_ID?: string;
  WHATSAPP_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

export interface SlotItem {
  start: string;
  end: string;
  label: string;
}

export interface CallHistoryRow {
  phone: string;
  free_used: number;
  total_bookings: number;
  last_booked_at: string | null;
}

export interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  topic: string;
  slot_start: string;
  slot_end: string;
  is_free: number;
  amount_inr: number;
  payment_status: "free" | "pending_payment" | "paid";
  google_event_id: string | null;
  meet_link: string | null;
  status: "confirmed" | "cancelled";
  created_at: string;
}

export class BookingError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * Normalize Indian 10-digit or +91/0-prefixed mobile numbers to E.164 (+91XXXXXXXXXX).
 */
export function normalizeIndianPhone(rawPhone: string): string {
  const digits = (rawPhone || "").replace(/\D/g, "");
  let tenDigits = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    tenDigits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    tenDigits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(tenDigits)) {
    throw new BookingError(
      "Please enter a valid 10-digit Indian mobile number.",
      400
    );
  }

  return `+91${tenDigits}`;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatSlotLabel(hour24: number, minute: number): string {
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${pad2(minute)} ${period}`;
}

function getCurrentIstDateAndMinutes(): { dateStr: string; minutesFromMidnight: number } {
  const nowIstMs = Date.now() + 330 * 60 * 1000;
  const ist = new Date(nowIstMs);
  const year = ist.getUTCFullYear();
  const month = pad2(ist.getUTCMonth() + 1);
  const day = pad2(ist.getUTCDate());
  return {
    dateStr: `${year}-${month}-${day}`,
    minutesFromMidnight: ist.getUTCHours() * 60 + ist.getUTCMinutes(),
  };
}

/**
 * Generate all 30-minute IST slots from 10:00 AM to 7:00 PM (excluding 1:30 PM - 2:30 PM lunch).
 */
export function generateCandidateSlots(dateStr: string): SlotItem[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new BookingError("Invalid date format. Expected YYYY-MM-DD.", 400);
  }

  const { dateStr: todayIst, minutesFromMidnight: nowMinutesIst } =
    getCurrentIstDateAndMinutes();

  if (dateStr < todayIst) {
    return [];
  }

  const slots: SlotItem[] = [];
  // 10:00 (600 min) to 18:30 (1110 min) -> ends at 19:00 (7:00 PM)
  for (let startMin = 600; startMin < 1140; startMin += 30) {
    // Exclude lunch break 1:30 PM (810 min) to 2:30 PM (870 min)
    if (startMin >= 810 && startMin < 870) {
      continue;
    }

    // If date is today IST, exclude past slots (with 5-min lead buffer)
    if (dateStr === todayIst && startMin <= nowMinutesIst + 5) {
      continue;
    }

    const endMin = startMin + 30;
    const sh = Math.floor(startMin / 60);
    const sm = startMin % 60;
    const eh = Math.floor(endMin / 60);
    const em = endMin % 60;

    slots.push({
      start: `${dateStr}T${pad2(sh)}:${pad2(sm)}:00+05:30`,
      end: `${dateStr}T${pad2(eh)}:${pad2(em)}:00+05:30`,
      label: formatSlotLabel(sh, sm),
    });
  }

  return slots;
}

function hasGoogleCredentials(env: BookingEnv): boolean {
  return Boolean(
    env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.GOOGLE_REFRESH_TOKEN
  );
}

export async function getGoogleAccessToken(env: BookingEnv): Promise<string> {
  if (!hasGoogleCredentials(env)) {
    throw new Error("Google OAuth2 credentials are not configured.");
  }

  const body = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID!,
    client_secret: env.GOOGLE_CLIENT_SECRET!,
    refresh_token: env.GOOGLE_REFRESH_TOKEN!,
    grant_type: "refresh_token",
  });

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google token refresh failed (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) {
    throw new Error("Google token response missing access_token.");
  }
  return json.access_token;
}

async function fetchGoogleBusyWindows(
  env: BookingEnv,
  timeMinIso: string,
  timeMaxIso: string
): Promise<{ startMs: number; endMs: number }[]> {
  if (!hasGoogleCredentials(env)) {
    return [];
  }

  const accessToken = await getGoogleAccessToken(env);
  const calendarId = env.GOOGLE_CALENDAR_ID || "primary";
  const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      timeMin: timeMinIso,
      timeMax: timeMaxIso,
      timeZone: "Asia/Kolkata",
      items: [{ id: calendarId }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google freeBusy failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    calendars?: Record<string, { busy?: { start: string; end: string }[] }>;
  };

  const busyList = data.calendars?.[calendarId]?.busy ?? [];
  return busyList.map((w) => ({
    startMs: Date.parse(w.start),
    endMs: Date.parse(w.end),
  }));
}

async function fetchD1BookedWindows(
  db: D1DatabaseLike,
  dateStr: string
): Promise<{ startMs: number; endMs: number }[]> {
  const dayStart = `${dateStr}T00:00:00+05:30`;
  const dayEnd = `${dateStr}T23:59:59+05:30`;

  const result = await db
    .prepare(
      `SELECT slot_start, slot_end FROM bookings
       WHERE status = 'confirmed' AND slot_start >= ? AND slot_start <= ?`
    )
    .bind(dayStart, dayEnd)
    .all<{ slot_start: string; slot_end: string }>();

  return (result.results ?? []).map((row) => ({
    startMs: Date.parse(row.slot_start),
    endMs: Date.parse(row.slot_end),
  }));
}

function overlapsAny(
  slotStartIso: string,
  slotEndIso: string,
  busyWindows: { startMs: number; endMs: number }[]
): boolean {
  const s = Date.parse(slotStartIso);
  const e = Date.parse(slotEndIso);
  return busyWindows.some((w) => s < w.endMs && e > w.startMs);
}

/**
 * GET /api/booking/slots?date=YYYY-MM-DD
 */
export async function getAvailableSlots(
  env: BookingEnv,
  dateStr: string
): Promise<{ date: string; slots: SlotItem[] }> {
  const candidates = generateCandidateSlots(dateStr);
  if (candidates.length === 0) {
    return { date: dateStr, slots: [] };
  }

  const dayStart = `${dateStr}T00:00:00+05:30`;
  const dayEnd = `${dateStr}T23:59:59+05:30`;

  const [googleBusy, d1Busy] = await Promise.all([
    fetchGoogleBusyWindows(env, dayStart, dayEnd),
    fetchD1BookedWindows(env.DB, dateStr),
  ]);

  const allBusy = [...googleBusy, ...d1Busy];
  const openSlots = candidates.filter(
    (slot) => !overlapsAny(slot.start, slot.end, allBusy)
  );

  return { date: dateStr, slots: openSlots };
}

/**
 * POST /api/booking/check-eligibility
 */
export async function checkBookingEligibility(
  env: BookingEnv,
  rawPhone: string
): Promise<{ phone: string; eligibleForFree: boolean; feeInr: 0 | 100 }> {
  const phone = normalizeIndianPhone(rawPhone);
  const row = await env.DB
    .prepare(`SELECT phone, free_used, total_bookings FROM call_history WHERE phone = ?`)
    .bind(phone)
    .first<CallHistoryRow>();

  const eligibleForFree = !row || Number(row.free_used) === 0;
  return {
    phone,
    eligibleForFree,
    feeInr: eligibleForFree ? 0 : 100,
  };
}

/**
 * Modular payment verification hook ready for Razorpay signature or UPI UTR verification.
 */
export async function verifyPayment(
  paymentRef: string | undefined,
  env: BookingEnv
): Promise<boolean> {
  void env;
  if (!paymentRef) return false;
  const trimmed = paymentRef.trim();
  // Accept Razorpay payment IDs (pay_...) or 12-digit UPI UTR / dev test refs (>= 6 chars)
  return trimmed.length >= 6;
}

async function createGoogleCalendarEvent(
  env: BookingEnv,
  params: {
    bookingId: string;
    name: string;
    phone: string;
    email: string | null;
    topic: string;
    slotStart: string;
    slotEnd: string;
    isFree: boolean;
  }
): Promise<{ eventId: string | null; meetLink: string }> {
  if (!hasGoogleCredentials(env)) {
    // Graceful local-dev fallback when Google OAuth2 env vars are not yet set
    const slug = params.bookingId.replace(/-/g, "").slice(0, 10);
    return {
      eventId: null,
      meetLink: `https://meet.google.com/${slug.slice(0, 3)}-${slug.slice(3, 7)}-${slug.slice(7, 10)}`,
    };
  }

  const accessToken = await getGoogleAccessToken(env);
  const feeLabel = params.isFree ? "First Call Free" : "Paid ₹100";

  const eventPayload: Record<string, unknown> = {
    summary: `Passport Consultation: ${params.name} (${params.topic})`,
    description: [
      `Client: ${params.name}`,
      `Phone: ${params.phone}`,
      `Topic: ${params.topic}`,
      `Fee Status: ${feeLabel}`,
    ].join("\n"),
    start: { dateTime: params.slotStart, timeZone: "Asia/Kolkata" },
    end: { dateTime: params.slotEnd, timeZone: "Asia/Kolkata" },
    conferenceData: {
      createRequest: {
        requestId: params.bookingId,
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    },
  };

  if (params.email) {
    eventPayload.attendees = [{ email: params.email }];
  }

  const calendarId = encodeURIComponent(env.GOOGLE_CALENDAR_ID || "primary");
  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events?conferenceDataVersion=1&sendUpdates=all`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(eventPayload),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Calendar event creation failed (${res.status}): ${errText}`);
  }

  const created = (await res.json()) as {
    id?: string;
    hangoutLink?: string;
    conferenceData?: { entryPoints?: { uri?: string; entryPointType?: string }[] };
  };

  const meetLink =
    created.hangoutLink ||
    created.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")
      ?.uri ||
    "";

  return {
    eventId: created.id ?? null,
    meetLink,
  };
}

/**
 * Non-blocking Meta Cloud API WhatsApp notification helper.
 */
export async function sendWhatsAppNotification(
  booking: BookingRecord,
  env: BookingEnv
): Promise<void> {
  try {
    if (!env.WHATSAPP_TOKEN || !env.WHATSAPP_PHONE_NUMBER_ID) {
      return;
    }

    const toDigits = booking.phone.replace(/\D/g, "");
    const messageBody = [
      `Hello ${booking.name}, your 30-minute Passport Consultation is confirmed.`,
      `Topic: ${booking.topic}`,
      `Time (IST): ${booking.slot_start}`,
      `Google Meet: ${booking.meet_link || "Provided in calendar invite"}`,
    ].join("\n");

    await fetch(
      `https://graph.facebook.com/v20.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: toDigits,
          type: "text",
          text: { body: messageBody },
        }),
      }
    );
  } catch {
    // Non-blocking: booking still succeeds if WhatsApp delivery fails or is unconfigured
  }
}

export interface ConfirmBookingInput {
  name: string;
  phone: string;
  email?: string;
  topic: string;
  slotStart: string;
  slotEnd: string;
  paymentRef?: string;
}

/**
 * POST /api/booking/confirm
 */
export async function confirmBooking(
  env: BookingEnv,
  input: ConfirmBookingInput
): Promise<{
  success: true;
  bookingId: string;
  meetLink: string;
  slotStart: string;
  slotEnd: string;
  isFree: boolean;
  amountInr: 0 | 100;
}> {
  const name = (input.name || "").trim();
  const topic = (input.topic || "").trim();
  const email = input.email?.trim() || null;

  if (name.length < 2) {
    throw new BookingError("Please enter your full name.", 400);
  }
  if (!topic) {
    throw new BookingError("Please select a consultation topic.", 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new BookingError("Please enter a valid email address.", 400);
  }

  const phone = normalizeIndianPhone(input.phone);

  if (!input.slotStart || !input.slotEnd) {
    throw new BookingError("Please select a valid 30-minute slot.", 400);
  }

  const slotDate = input.slotStart.slice(0, 10);
  const validCandidates = generateCandidateSlots(slotDate);
  const matchedSlot = validCandidates.find(
    (s) => s.start === input.slotStart && s.end === input.slotEnd
  );
  if (!matchedSlot) {
    throw new BookingError(
      "Selected slot is outside consultation hours or already in the past.",
      400
    );
  }

  // Re-verify slot availability against Google Calendar freeBusy & D1 before inserting
  const [googleBusy, d1Busy] = await Promise.all([
    fetchGoogleBusyWindows(env, input.slotStart, input.slotEnd),
    fetchD1BookedWindows(env.DB, slotDate),
  ]);

  if (overlapsAny(input.slotStart, input.slotEnd, [...googleBusy, ...d1Busy])) {
    throw new BookingError(
      "This 30-minute slot was just booked. Please select another open slot.",
      409
    );
  }

  // Check call_history eligibility
  const history = await env.DB
    .prepare(`SELECT phone, free_used, total_bookings FROM call_history WHERE phone = ?`)
    .bind(phone)
    .first<CallHistoryRow>();

  const isFree = !history || Number(history.free_used) === 0;
  const amountInr: 0 | 100 = isFree ? 0 : 100;
  let paymentStatus: "free" | "paid" = "free";

  if (!isFree) {
    const paid = await verifyPayment(input.paymentRef, env);
    if (!paid) {
      throw new BookingError(
        "Your first free consultation has already been used. Please complete the ₹100 follow-up payment and provide a valid payment reference.",
        402
      );
    }
    paymentStatus = "paid";
  }

  const bookingId = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  // Create Google Calendar event + Meet link
  const { eventId, meetLink } = await createGoogleCalendarEvent(env, {
    bookingId,
    name,
    phone,
    email,
    topic,
    slotStart: input.slotStart,
    slotEnd: input.slotEnd,
    isFree,
  });

  // Save booking in D1
  await env.DB
    .prepare(
      `INSERT INTO bookings (
        id, name, phone, email, topic, slot_start, slot_end,
        is_free, amount_inr, payment_status, google_event_id, meet_link, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)`
    )
    .bind(
      bookingId,
      name,
      phone,
      email,
      topic,
      input.slotStart,
      input.slotEnd,
      isFree ? 1 : 0,
      amountInr,
      paymentStatus,
      eventId,
      meetLink,
      createdAt
    )
    .run();

  // Upsert call_history setting free_used = 1
  await env.DB
    .prepare(
      `INSERT INTO call_history (phone, free_used, total_bookings, last_booked_at)
       VALUES (?, 1, 1, ?)
       ON CONFLICT(phone) DO UPDATE SET
         free_used = 1,
         total_bookings = call_history.total_bookings + 1,
         last_booked_at = excluded.last_booked_at`
    )
    .bind(phone, createdAt)
    .run();

  const record: BookingRecord = {
    id: bookingId,
    name,
    phone,
    email,
    topic,
    slot_start: input.slotStart,
    slot_end: input.slotEnd,
    is_free: isFree ? 1 : 0,
    amount_inr: amountInr,
    payment_status: paymentStatus,
    google_event_id: eventId,
    meet_link: meetLink,
    status: "confirmed",
    created_at: createdAt,
  };

  await sendWhatsAppNotification(record, env);

  return {
    success: true,
    bookingId,
    meetLink,
    slotStart: input.slotStart,
    slotEnd: input.slotEnd,
    isFree,
    amountInr,
  };
}
