import { MetadataRoute } from "next";
import { getActiveStateSlugs } from "@/data/states";
import { ALL_CITIES } from "@/data/cities";
import { getAllFaqSlugs } from "@/data/faqRegistry";
import { PASSPORT_ACTS_AND_RULES } from "@/data/passportActsAndRules";
import { SONIPAT_PLACES } from "@/data/sonipatPlaces";
import { GUIDES } from "@/data/guides";
import { NON_CORE_PASSPORT_SERVICES } from "@/lib/passportServices";
import { PAN_SERVICES } from "@/lib/panServices";
import { NON_CORE_APOSTILLE_SERVICES } from "@/lib/apostilleServices";
import { VISA_SERVICES } from "@/lib/visaServices";
import { VOTER_SERVICES } from "@/lib/voterServices";
import { GAZETTE_SERVICES } from "@/lib/gazetteServices";
import { MSME_SERVICES } from "@/lib/msmeServices";
import { LOC_SERVICES } from "@/lib/locServices";

const DEDICATED_RESOURCE_ROUTES = [
  { path: "/about", priority: 0.9 },
  { path: "/terms", priority: 0.5 },
  { path: "/services", priority: 0.95 },
  { path: "/charges", priority: 0.9 },
  { path: "/about-us", priority: 0.85 },
  { path: "/book-call", priority: 0.9 },
  { path: "/apostilles", priority: 0.9 },
  { path: "/apostilles/english", priority: 0.85 },
  { path: "/apostilles/hindi", priority: 0.85 },
  { path: "/pcc", priority: 0.9 },
  { path: "/pcc/english", priority: 0.85 },
  { path: "/pcc/hindi", priority: 0.85 },
  { path: "/articles", priority: 0.85 },
  { path: "/blog", priority: 0.85 },
  { path: "/faqs", priority: 0.9 },
  { path: "/passport-acts-and-rules", priority: 0.9 },
  { path: "/tatkaal-passport-assistance", priority: 0.95 },
  { path: "/tatkaal-3-out-of-13-documents-rule", priority: 0.95 },
  { path: "/passport-renewal-india", priority: 0.95 },
  { path: "/fresh-passport-india", priority: 0.95 },
  { path: "/lost-damaged-passport-india", priority: 0.95 },
  { path: "/police-clearance-certificate-pcc", priority: 0.95 },
  { path: "/apostille-services-india", priority: 0.9 },
  { path: "/passport-annexure-j", priority: 0.9 },
  { path: "/passport-annexures", priority: 0.85 },
  { path: "/passport-document-checklist", priority: 0.85 },
  { path: "/passport-police-verification-guide", priority: 0.85 },
  { path: "/sonipat/newborn-baby-aadhaar-card", priority: 0.9 },
  { path: "/sonipat/marriage-certificate", priority: 0.9 },
  { path: "/aadhaar-services-sonipat", priority: 0.9 },
  { path: "/disclaimer", priority: 0.6 },
  { path: "/payment-policy", priority: 0.6 },
  { path: "/privacy-policy", priority: 0.6 },
  { path: "/terms-and-conditions", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thepassportsexperts.com";
  const currentDate = new Date();

  const resourceRoutes = DEDICATED_RESOURCE_ROUTES.map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: r.priority,
  }));

  const stateRoutes = getActiveStateSlugs().map((stateSlug) => ({
    url: `${baseUrl}/passport-services-in-${stateSlug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.95,
  }));

  const cityRoutes = ALL_CITIES.map((city) => ({
    url: `${baseUrl}/passport-agent-${city.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: city.isPhysicalHub || city.isMetro ? 0.9 : 0.8,
  }));

  const faqRoutes = getAllFaqSlugs().map((faqSlug) => ({
    url: `${baseUrl}/faqs/${faqSlug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const actRuleRoutes = PASSPORT_ACTS_AND_RULES.flatMap((doc) => [
    {
      url: `${baseUrl}/passport-acts-and-rules/${doc.slug}/english`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/passport-acts-and-rules/${doc.slug}/hindi`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    },
  ]);

  const passportServiceRoutes = NON_CORE_PASSPORT_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const panServiceRoutes = PAN_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const apostilleServiceRoutes = NON_CORE_APOSTILLE_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const visaServiceRoutes = VISA_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const voterServiceRoutes = VOTER_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const gazetteServiceRoutes = GAZETTE_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const msmeServiceRoutes = MSME_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  const locServiceRoutes = LOC_SERVICES.map((service) => ({
    url: `${baseUrl}${service.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: service.priority === "P1" ? 0.9 : 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...resourceRoutes,
    ...passportServiceRoutes,
    ...panServiceRoutes,
    ...apostilleServiceRoutes,
    ...visaServiceRoutes,
    ...voterServiceRoutes,
    ...gazetteServiceRoutes,
    ...msmeServiceRoutes,
    ...locServiceRoutes,
    ...actRuleRoutes,
    ...stateRoutes,
    ...cityRoutes,
    ...SONIPAT_PLACES.map((p) => ({
      url: `${baseUrl}/sonipat/sonipat_places/${p.slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority:
        p.category === "Industrial Estate" || p.category === "Urban Sector & Locality"
          ? 0.8
          : 0.7,
    })),
    ...faqRoutes,
    { url: `${baseUrl}/guide`, lastModified: currentDate, changeFrequency: "weekly" as const, priority: 0.9 },
    ...GUIDES.map((g) => ({ url: `${baseUrl}/guide/${g.slug}`, lastModified: currentDate, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
