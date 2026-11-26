import { NextResponse } from "next/server";
import { otpStore, cleanPhone } from "@/lib/otpStore";
import { getUser, getUserApplications } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = cleanPhone(body.phone || "");
    const submittedOtp = (body.otp || "").toString().trim();

    if (!phone || phone.length !== 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (!submittedOtp || submittedOtp.length !== 6) {
      return NextResponse.json(
        { error: "Please enter the complete 6-digit OTP." },
        { status: 400 }
      );
    }

    const record = otpStore.get(phone);

    if (!record) {
      return NextResponse.json(
        { error: "No OTP request found for this number or it has expired. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(phone);
      return NextResponse.json(
        { error: "OTP has expired. Please request a new verification code." },
        { status: 400 }
      );
    }

    if (record.attempts >= 5) {
      otpStore.delete(phone);
      return NextResponse.json(
        { error: "Too many failed attempts. For security, please request a fresh OTP." },
        { status: 429 }
      );
    }

    if (record.otp !== submittedOtp) {
      record.attempts += 1;
      return NextResponse.json(
        { error: `Invalid OTP code. You have ${5 - record.attempts} attempts remaining.` },
        { status: 400 }
      );
    }

    // Success: consume OTP
    otpStore.delete(phone);

    // Fetch user from real database
    const existingUser = await getUser(phone);
    const userApplications = await getUserApplications(phone);

    if (existingUser) {
      return NextResponse.json({
        success: true,
        message: "Logged in successfully.",
        isNewUser: false,
        user: {
          name: existingUser.name,
          phone: `+91 ${phone}`,
          email: existingUser.email || "",
          city: existingUser.city || "Sonipat Hub",
          refId: userApplications[0]?.id || `TPE-2026-${phone.slice(-4)}`,
          status: userApplications[0]?.status || "Active Registered Account",
          isProfileComplete: true,
        },
        applications: userApplications,
      });
    } else {
      // First-time user: Needs profile completion
      return NextResponse.json({
        success: true,
        message: "Mobile verified. Please complete your applicant profile.",
        isNewUser: true,
        user: {
          name: "",
          phone: `+91 ${phone}`,
          email: "",
          city: "Sonipat Hub (POPSK Walk-in)",
          refId: `TPE-2026-${phone.slice(-4)}`,
          status: "Profile Pending",
          isProfileComplete: false,
        },
        applications: [],
      });
    }
  } catch (err) {
    console.error("verify-otp error:", err);
    return NextResponse.json(
      { error: "Internal server error during verification." },
      { status: 500 }
    );
  }
}
