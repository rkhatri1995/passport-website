import { MetadataRoute } from "next";
import { getActiveStateSlugs } from "@/data/states";
import { ALL_CITIES } from "@/data/cities";

const DEDICATED_RESOURCE_ROUTES = [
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
  { path: "/passport-fees-india", priority: 0.85 },
  { path: "/passport-police-verification-guide", priority: 0.85 },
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

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...resourceRoutes,
    ...stateRoutes,
    ...cityRoutes,
  ];
}
