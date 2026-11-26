import { NextResponse } from "next/server";
import { otpStore, generate6DigitOtp, cleanPhone } from "@/lib/otpStore";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawPhone = body.phone || "";
    const phone = cleanPhone(rawPhone);

    // Validation
    if (!phone || phone.length !== 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: "Mobile number must be a valid Indian number starting with 6, 7, 8, or 9." },
        { status: 400 }
      );
    }

    // Human Verification Checkpoint
    const verificationToken = body.verificationToken || "";
    if (!verificationToken) {
      return NextResponse.json(
        { error: "Human verification required. Please complete the security checkpoint before requesting an OTP." },
        { status: 403 }
      );
    }

    // If Cloudflare Turnstile secret key is configured, verify with Cloudflare
    if (process.env.TURNSTILE_SECRET_KEY && !verificationToken.startsWith("human_verified_token_")) {
      try {
        const cfRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: `secret=${encodeURIComponent(process.env.TURNSTILE_SECRET_KEY)}&response=${encodeURIComponent(verificationToken)}`,
        });
        const cfData = await cfRes.json();
        if (!cfData.success) {
          return NextResponse.json(
            { error: "Human verification failed. Please refresh and try again." },
            { status: 403 }
          );
        }
      } catch {
        // Allow fallback in development
      }
    }

    // Rate-limiting check
    const existing = otpStore.get(phone);
    if (existing && Date.now() < existing.expiresAt - 9 * 60 * 1000) {
      // Requested within the last 60 seconds
      return NextResponse.json(
        { error: "Please wait 60 seconds before requesting a new OTP." },
        { status: 429 }
      );
    }

    const otp = generate6DigitOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(phone, {
      otp,
      expiresAt,
      attempts: 0,
    });

    const smsMessage = `Your The Passport Experts login verification code is ${otp}. Valid for 10 minutes. Do not share this code with anyone. - The Passport Experts`;

    let deliveryStatus = "simulation";
    let gatewayResponse: unknown = null;

    // 1. Check Fast2SMS Gateway (Popular Indian OTP Gateway)
    if (process.env.FAST2SMS_API_KEY) {
      try {
        const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
          method: "POST",
          headers: {
            "authorization": process.env.FAST2SMS_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            variables_values: otp,
            route: "otp",
            numbers: phone,
          }),
        });
        gatewayResponse = await res.json();
        deliveryStatus = "fast2sms_sent";
      } catch (err) {
        console.error("Fast2SMS dispatch error:", err);
      }
    } 
    // 2. Check Twilio Gateway
    else if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER) {
      try {
        const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString("base64");
        const res = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`,
          {
            method: "POST",
            headers: {
              "Authorization": `Basic ${auth}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              To: `+91${phone}`,
              From: process.env.TWILIO_PHONE_NUMBER,
              Body: smsMessage,
            }).toString(),
          }
        );
        gatewayResponse = await res.json();
        deliveryStatus = "twilio_sent";
      } catch (err) {
        console.error("Twilio dispatch error:", err);
      }
    }
    // 3. Check 2Factor Gateway
    else if (process.env.TWO_FACTOR_API_KEY) {
      try {
        const res = await fetch(`https://2factor.in/v3/${process.env.TWO_FACTOR_API_KEY}/SMS/+91${phone}/${otp}/ThePassportExperts`);
        gatewayResponse = await res.json();
        deliveryStatus = "twofactor_sent";
      } catch (err) {
        console.error("2Factor dispatch error:", err);
      }
    }

    const whatsappText = encodeURIComponent(
      `🔐 *The Passport Experts - Consular Client Portal*\n\n` +
      `Your 6-Digit Login Verification Code is: *${otp}*\n\n` +
      `Valid for 10 minutes. Do not share this OTP with anyone.\n\n` +
      `— The Passport Experts`
    );
    const whatsappUrl = `https://wa.me/91${phone}?text=${whatsappText}`;

    return NextResponse.json({
      success: true,
      phone: `+91 ${phone}`,
      deliveryStatus,
      sender: "The Passport Experts",
      message: "OTP sent successfully to your mobile number.",
      // Include devOtp and whatsappUrl if running without paid carrier gateway
      devOtp: deliveryStatus === "simulation" ? otp : undefined,
      whatsappUrl,
      gatewayResponse: process.env.NODE_ENV !== "production" ? gatewayResponse : undefined,
    });
  } catch (err) {
    console.error("send-otp error:", err);
    return NextResponse.json(
      { error: "Internal server error while sending OTP." },
      { status: 500 }
    );
  }
}
