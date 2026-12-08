import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import TopicFaqsPageClient from "@/components/TopicFaqsPageClient";
import { getAllFaqSlugs, getFaqEntryBySlug } from "@/data/faqRegistry";
import { BASE_URL, LOGO_URL, getFaqJsonLd, getBreadcrumbJsonLd } from "@/lib/jsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllFaqSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getFaqEntryBySlug(slug);
  if (!entry) return {};

  const canonicalUrl = `${BASE_URL}/faqs/${slug}`;
  return {
    title: entry.title,
    description: entry.subtitle,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${entry.title} | The Passports Experts`,
      description: entry.subtitle,
      url: canonicalUrl,
      type: "website",
      siteName: "The Passports Experts",
      images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
    },
  };
}

export default async function TopicFaqsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getFaqEntryBySlug(slug);
  if (!entry) notFound();

  const faqSchema = getFaqJsonLd(entry.faqs);
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQs", path: "/faqs" },
    { name: entry.badgeText, path: `/faqs/${slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TopicFaqsPageClient
        title={entry.title}
        subtitle={entry.subtitle}
        badgeText={entry.badgeText}
        backHref={entry.backHref}
        backLabel={entry.backLabel}
        faqs={entry.faqs}
      />
    </>
  );
}
