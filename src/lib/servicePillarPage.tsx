import React from "react";
import type { Metadata } from "next";
import ServicePillarClient from "@/components/ServicePillarClient";
import { SERVICE_PILLARS } from "@/data/servicePillars";
import {
  BASE_URL,
  LOGO_URL,
  getGenericServiceJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

export function buildServicePillarMetadata(slug: string): Metadata {
  const data = SERVICE_PILLARS[slug];
  const pageUrl = `${BASE_URL}/${slug}`;

  return {
    title: data.seoTitle,
    description: data.seoDescription,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${data.seoTitle} | The Passport Experts`,
      description: data.seoDescription,
      url: pageUrl,
      type: "website",
      siteName: "The Passport Experts",
      images: [{ url: LOGO_URL, alt: "The Passport Experts" }],
    },
  };
}

export function ServicePillarPageView({ slug }: { slug: string }) {
  const data = SERVICE_PILLARS[slug];

  const serviceSchema = getGenericServiceJsonLd({
    path: `/${slug}`,
    name: data.serviceName,
    serviceType: data.serviceType,
    description: data.seoDescription,
  });

  const faqSchema = getFaqJsonLd(data.faqs);

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: data.breadcrumbLabel, path: `/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicePillarClient data={data} />
    </>
  );
}
