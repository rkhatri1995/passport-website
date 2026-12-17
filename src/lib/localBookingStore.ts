import fs from "fs";
import path from "path";
import type {
  BookingEnv,
  BookingRecord,
  CallHistoryRow,
  D1DatabaseLike,
  D1PreparedStatementLike,
} from "./bookingEngine";

interface LocalStoreData {
  call_history: Record<string, CallHistoryRow>;
  bookings: BookingRecord[];
}

const STORE_PATH = path.join(process.cwd(), ".next", "booking-dev-store.json");

function readStore(): LocalStoreData {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
      return {
        call_history: parsed.call_history ?? {},
        bookings: parsed.bookings ?? [],
      };
    }
  } catch {
    // ignore corrupt dev store and reset
  }
  return { call_history: {}, bookings: [] };
}

function writeStore(data: LocalStoreData): void {
  try {
    fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // ignore write errors in read-only environments
  }
}

class LocalD1Statement implements D1PreparedStatementLike {
  private query: string;
  private params: unknown[] = [];

  constructor(query: string) {
    this.query = query.replace(/\s+/g, " ").trim();
  }

  bind(...values: unknown[]): D1PreparedStatementLike {
    this.params = values;
    return this;
  }

  async first<T = Record<string, unknown>>(): Promise<T | null> {
    const store = readStore();
    if (this.query.startsWith("SELECT phone, free_used, total_bookings FROM call_history")) {
      const phone = String(this.params[0] ?? "");
      const row = store.call_history[phone] ?? null;
      return (row as unknown as T) ?? null;
    }
    return null;
  }

  async all<T = Record<string, unknown>>(): Promise<{ results: T[] }> {
    const store = readStore();
    if (this.query.startsWith("SELECT slot_start, slot_end FROM bookings")) {
      const dayStart = String(this.params[0] ?? "");
      const dayEnd = String(this.params[1] ?? "");
      const matches = store.bookings
        .filter(
          (b) =>
            b.status === "confirmed" &&
            b.slot_start >= dayStart &&
            b.slot_start <= dayEnd
        )
        .map((b) => ({ slot_start: b.slot_start, slot_end: b.slot_end }));
      return { results: matches as unknown as T[] };
    }
    return { results: [] };
  }

  async run(): Promise<{ success: boolean }> {
    const store = readStore();

    if (this.query.startsWith("INSERT INTO bookings")) {
      const [
        id,
        name,
        phone,
        email,
        topic,
        slot_start,
        slot_end,
        is_free,
        amount_inr,
        payment_status,
        google_event_id,
        meet_link,
        created_at,
      ] = this.params;

      store.bookings.push({
        id: String(id),
        name: String(name),
        phone: String(phone),
        email: email ? String(email) : null,
        topic: String(topic),
        slot_start: String(slot_start),
        slot_end: String(slot_end),
        is_free: Number(is_free),
        amount_inr: Number(amount_inr),
        payment_status: payment_status as BookingRecord["payment_status"],
        google_event_id: google_event_id ? String(google_event_id) : null,
        meet_link: meet_link ? String(meet_link) : null,
        status: "confirmed",
        created_at: String(created_at),
      });
      writeStore(store);
      return { success: true };
    }

    if (this.query.startsWith("INSERT INTO call_history")) {
      const phone = String(this.params[0] ?? "");
      const lastBookedAt = String(this.params[1] ?? "");
      const existing = store.call_history[phone];
      if (existing) {
        store.call_history[phone] = {
          phone,
          free_used: 1,
          total_bookings: existing.total_bookings + 1,
          last_booked_at: lastBookedAt,
        };
      } else {
        store.call_history[phone] = {
          phone,
          free_used: 1,
          total_bookings: 1,
          last_booked_at: lastBookedAt,
        };
      }
      writeStore(store);
      return { success: true };
    }

    return { success: true };
  }
}

const localD1: D1DatabaseLike = {
  prepare(query: string) {
    return new LocalD1Statement(query);
  },
};

export function getLocalBookingEnv(): BookingEnv {
  return {
    DB: localD1,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN: process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_CALENDAR_ID: process.env.GOOGLE_CALENDAR_ID,
    WHATSAPP_TOKEN: process.env.WHATSAPP_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID: process.env.WHATSAPP_PHONE_NUMBER_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
  };
}
