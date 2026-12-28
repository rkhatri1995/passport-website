import React from "react";
import type { Metadata } from "next";
import AboutUsClient from "@/components/AboutUsClient";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/about-us`;
const MSME_URN = process.env.NEXT_PUBLIC_UDYAM_URN?.trim() || "";
const MSME_CERT_URL = process.env.NEXT_PUBLIC_MSME_CERTIFICATE_URL?.trim() || "";

export const metadata: Metadata = {
  title: "About Us & Business Credentials | The Passports Experts (Since 2011)",
  description:
    "Independent passport consultancy led by Rohit Khatri since 2011 beside Model Town POPSK, Sonipat. View our walk-in desk details and verified business credentials.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "About Us & Business Credentials | The Passports Experts",
    description:
      "Serving citizens online across India and in person at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001 since 2011.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
]);

export default function AboutUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutUsClient msmeUrn={MSME_URN} msmeCertificateUrl={MSME_CERT_URL} />
    </>
  );
}
