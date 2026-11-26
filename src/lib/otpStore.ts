// In-memory OTP cache with expiration & attempt tracking

export interface OtpRecord {
  otp: string;
  expiresAt: number;
  attempts: number;
}

const globalForOtp = global as unknown as { otpStore: Map<string, OtpRecord> };

export const otpStore = globalForOtp.otpStore || new Map<string, OtpRecord>();
if (process.env.NODE_ENV !== "production") {
  globalForOtp.otpStore = otpStore;
}

export function generate6DigitOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, "").slice(-10);
}
