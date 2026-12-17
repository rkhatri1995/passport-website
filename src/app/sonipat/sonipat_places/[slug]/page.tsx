import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import SonipatTemplate from "@/components/SonipatTemplate";
import {
  SONIPAT_PLACES,
  SONIPAT_PLACES_BY_SLUG,
  DEFAULT_SONIPAT_FAQS,
} from "@/data/sonipatPlaces";
import { BASE_URL, LOGO_URL, SUPPORT_PHONE } from "@/lib/jsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return SONIPAT_PLACES.map((place) => ({
    slug: place.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = SONIPAT_PLACES_BY_SLUG[slug];
  if (!place) return {};

  const title = `Passport Agent in ${place.name}, ${place.tehsilOrZone} | Near Sonipat POPSK`;
  const description = `Trusted Passport Agent serving ${place.name} (${place.category}, ${place.tehsilOrZone}) near Sonipat Model Town POPSK. Fast Tatkaal, Fresh, Renewal, Minor & PCC passport assistance.`;
  const canonicalPath = `/sonipat/sonipat_places/${place.slug}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${canonicalPath}`,
      type: "website",
      siteName: "The Passports Experts",
      images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
    },
  };
}

export default async function SonipatPlacePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = SONIPAT_PLACES_BY_SLUG[slug];
  if (!place) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/sonipat/sonipat_places/${place.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${pageUrl}/#localbusiness`,
        name: `The Passports Experts — ${place.name}, ${place.tehsilOrZone}`,
        url: pageUrl,
        logo: LOGO_URL,
        image: LOGO_URL,
        description: `Passport consultancy serving ${place.name} (${place.category}) in ${place.tehsilOrZone} from SCO 2, Model Town POPSK Sonipat.`,
        telephone: SUPPORT_PHONE,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "SCO 2, Model Town, Old DC Road, Near Passport and Post Office",
          addressLocality: "Sonipat",
          addressRegion: "Haryana",
          postalCode: "131001",
          addressCountry: "IN",
        },
        areaServed: {
          "@type": "Place",
          name: `${place.name}, ${place.tehsilOrZone}, Sonipat`,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.9",
          reviewCount: "250",
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}/#faq`,
        mainEntity: DEFAULT_SONIPAT_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SonipatTemplate faqs={DEFAULT_SONIPAT_FAQS} place={place} />
    </>
  );
}
