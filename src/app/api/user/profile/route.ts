import { NextResponse } from "next/server";
import { getUser, saveUser, getUserApplications } from "@/lib/db";
import { cleanPhone } from "@/lib/otpStore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawPhone = searchParams.get("phone") || "";
    const phone = cleanPhone(rawPhone);

    if (!phone || phone.length !== 10) {
      return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });
    }

    const user = await getUser(phone);
    const applications = await getUserApplications(phone);

    if (!user) {
      return NextResponse.json({ found: false, user: null, applications: [] });
    }

    return NextResponse.json({
      found: true,
      user,
      applications,
    });
  } catch (err) {
    console.error("GET /api/user/profile error:", err);
    return NextResponse.json({ error: "Failed to fetch user profile." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = cleanPhone(body.phone || "");
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const city = (body.city || "").trim();

    if (!phone || phone.length !== 10) {
      return NextResponse.json({ error: "Valid 10-digit phone number is required." }, { status: 400 });
    }

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Full legal name is required (minimum 2 characters)." }, { status: 400 });
    }

    const saved = await saveUser({
      phone,
      name,
      email,
      city: city || "Sonipat Hub",
    });

    const applications = await getUserApplications(phone);

    return NextResponse.json({
      success: true,
      message: "Profile saved successfully.",
      user: {
        name: saved.name,
        phone: `+91 ${saved.phone}`,
        email: saved.email || "",
        city: saved.city || "Sonipat Hub",
        refId: applications[0]?.id || `TPE-2026-${saved.phone.slice(-4)}`,
        status: applications[0]?.status || "Active Registered Account",
        isProfileComplete: true,
      },
      applications,
    });
  } catch (err) {
    console.error("POST /api/user/profile error:", err);
    return NextResponse.json({ error: "Failed to save profile." }, { status: 500 });
  }
}
