import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import StatePageTemplate from "@/components/StatePageTemplate";
import CityPageTemplate from "@/components/CityPageTemplate";
import { getStateBlueprint, getActiveStateSlugs } from "@/data/states";
import { getCityBySlug, getDynamicCitySlugs } from "@/data/cities";
import {
  BASE_URL,
  LOGO_URL,
  getStateServiceJsonLd,
  getMetroCityJsonLd,
  getFaqJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/jsonLd";

const STATE_PREFIX = "passport-services-in-";
const CITY_PREFIX = "passport-agent-";

export const dynamicParams = false;

export function generateStaticParams() {
  const stateParams = getActiveStateSlugs().map((stateSlug) => ({
    slug: `${STATE_PREFIX}${stateSlug}`,
  }));

  const cityParams = getDynamicCitySlugs().map((citySlug) => ({
    slug: `${CITY_PREFIX}${citySlug}`,
  }));

  return [...stateParams, ...cityParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug.startsWith(STATE_PREFIX)) {
    const stateSlug = slug.slice(STATE_PREFIX.length);
    const state = getStateBlueprint(stateSlug);
    if (!state) return {};

    const canonicalUrl = `${BASE_URL}/${slug}`;
    return {
      title: state.seoTitle,
      description: state.seoDescription,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: state.seoTitle,
        description: state.seoDescription,
        url: canonicalUrl,
        type: "website",
        siteName: "The Passport Experts",
        images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
      },
    };
  }

  if (slug.startsWith(CITY_PREFIX)) {
    const citySlug = slug.slice(CITY_PREFIX.length);
    const city = getCityBySlug(citySlug);
    if (!city || city.hasStaticRoute) return {};

    const canonicalUrl = `${BASE_URL}/${slug}`;
    return {
      title: city.metaTitle,
      description: city.metaDescription,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title: city.metaTitle,
        description: city.metaDescription,
        url: canonicalUrl,
        type: "website",
        siteName: "The Passport Experts",
        images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
      },
    };
  }

  return {};
}

export default async function DynamicLocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug.startsWith(STATE_PREFIX)) {
    const stateSlug = slug.slice(STATE_PREFIX.length);
    const state = getStateBlueprint(stateSlug);
    if (!state) notFound();

    const serviceSchema = getStateServiceJsonLd({
      slug: state.slug,
      stateName: state.name,
      description: state.seoDescription,
      districts: state.districts.map((d) => d.name),
      services: state.services.map((s) => ({
        title: s.title,
        description: s.description,
      })),
    });
    const faqSchema = getFaqJsonLd(state.faqs);
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: `Passport Services in ${state.name}`, path: `/${slug}` },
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
        <StatePageTemplate state={state} />
      </>
    );
  }

  if (slug.startsWith(CITY_PREFIX)) {
    const citySlug = slug.slice(CITY_PREFIX.length);
    const city = getCityBySlug(citySlug);
    if (!city || city.hasStaticRoute) notFound();

    const cityServiceSchema = getMetroCityJsonLd({
      slug: `${CITY_PREFIX}${city.slug}`,
      cityName: city.name,
      stateOrRegion: city.stateName,
      description: city.metaDescription,
    });
    const cityFaqSchema = getFaqJsonLd(city.faqs);
    const breadcrumbSchema = getBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: city.stateName, path: `/passport-services-in-${city.stateSlug}` },
      { name: `Passport Agent in ${city.name}`, path: `/${slug}` },
    ]);

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cityFaqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <CityPageTemplate
          cityName={city.name}
          stateOrRegion={city.stateName}
          isPhysicalHub={city.isPhysicalHub}
          addressOrCoverage={city.addressOrCoverage}
          pskList={city.pskList}
          metaDescription={city.metaDescription}
          heroHeadline={city.heroHeadline}
          heroDescription={city.heroDescription}
          faqs={city.faqs}
        />
      </>
    );
  }

  notFound();
}
