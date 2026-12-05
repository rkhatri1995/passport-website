import React from "react";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { BASE_URL, LOGO_URL, getHomepageJsonLd, getFaqJsonLd } from "@/lib/jsonLd";
import { HOMEPAGE_FAQ_SCHEMA_ITEMS } from "@/data/homepageFaqs";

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
    siteName: "The Passport Experts",
    images: [{ url: LOGO_URL, alt: "The Passport Experts" }],
  },
};

export default function Home() {
  const homepageJsonLd = getHomepageJsonLd();
  const faqJsonLd = getFaqJsonLd(HOMEPAGE_FAQ_SCHEMA_ITEMS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
