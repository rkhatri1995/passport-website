import React from "react";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { BASE_URL, LOGO_URL, getHomepageJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
  description:
    "The Passports Experts — pan-India passport agent consultancy for passport renewal, tatkal passport, fresh, lost, damaged and correction cases. Passport Seva form filing, document pre-check and PSK/POPSK appointment guidance. Govt fees separate.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
    description:
      "Pan-India passport renewal, tatkal passport and fresh passport guidance — Passport Seva form filing, document pre-checks & PSK/POPSK appointment support across all 28 Indian states & UTs.",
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
