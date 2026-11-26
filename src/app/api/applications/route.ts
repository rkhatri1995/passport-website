import { NextResponse } from "next/server";
import { getUserApplications, createApplication, getApplicationById } from "@/lib/db";
import { cleanPhone } from "@/lib/otpStore";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawPhone = searchParams.get("phone") || "";
    const appId = searchParams.get("id") || "";

    if (appId) {
      const app = await getApplicationById(appId);
      if (!app) {
        return NextResponse.json({ error: "Application not found." }, { status: 404 });
      }
      return NextResponse.json({ application: app });
    }

    const phone = cleanPhone(rawPhone);
    if (!phone || phone.length !== 10) {
      return NextResponse.json({ error: "Valid 10-digit phone number is required." }, { status: 400 });
    }

    const applications = await getUserApplications(phone);
    return NextResponse.json({ applications });
  } catch (err) {
    console.error("GET /api/applications error:", err);
    return NextResponse.json({ error: "Failed to fetch applications." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phone = cleanPhone(body.userPhone || body.phone || "");
    const applicantName = (body.applicantName || "").trim();
    const serviceId = body.serviceId || "Fresh Passport";
    const serviceName = body.serviceName || "Fresh / Normal Passport";
    const serviceCategory = body.serviceCategory || "passport";
    const personalInfo = body.personalInfo || {};
    const documents = body.documents || [];
    const jurisdiction = body.jurisdiction || "Sonipat Hub (POPSK Walk-in)";

    if (!phone || phone.length !== 10) {
      return NextResponse.json({ error: "Valid 10-digit phone number is required." }, { status: 400 });
    }

    if (!applicantName) {
      return NextResponse.json({ error: "Applicant name is required." }, { status: 400 });
    }

    const newApp = await createApplication({
      userPhone: phone,
      applicantName,
      serviceId,
      serviceName,
      serviceCategory,
      jurisdiction,
      personalInfo,
      documents,
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
      application: newApp,
    });
  } catch (err) {
    console.error("POST /api/applications error:", err);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
