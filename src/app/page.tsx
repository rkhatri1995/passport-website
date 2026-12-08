import React from "react";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { BASE_URL, LOGO_URL, getHomepageJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Online Passport Consultancy India | Fresh, Renewal & Tatkaal",
  description:
    "Online passport form filing, document pre-checks & PSK/POPSK slot guidance across India for Fresh, Renewal, Tatkaal & Lost applications. Govt fees separate.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Online Passport Consultancy India | Fresh, Renewal & Tatkaal",
    description:
      "Error-free passport form filing, document pre-checks & PSK/POPSK appointment guidance across all 28 Indian states & UTs.",
    url: BASE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

export default function Home() {
  const homepageJsonLd = getHomepageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
