-- D1 Migration: 10-Minute Consultation Booking System
-- Tables: call_history (free-call eligibility) & bookings

CREATE TABLE IF NOT EXISTS call_history (
  phone TEXT PRIMARY KEY,
  free_used INTEGER NOT NULL DEFAULT 0,
  total_bookings INTEGER NOT NULL DEFAULT 0,
  last_booked_at TEXT
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  topic TEXT NOT NULL,
  slot_start TEXT NOT NULL,
  slot_end TEXT NOT NULL,
  is_free INTEGER NOT NULL,
  amount_inr INTEGER NOT NULL,
  payment_status TEXT NOT NULL,
  google_event_id TEXT,
  meet_link TEXT,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bookings_slot_status
  ON bookings (slot_start, status);

CREATE INDEX IF NOT EXISTS idx_bookings_phone
  ON bookings (phone);
