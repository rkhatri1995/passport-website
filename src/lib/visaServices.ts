import visaServicesRaw from "@/data/visaServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export type VisaServiceEntry = PassportServiceEntry & {
  hideGovtFee?: boolean;
};

export const VISA_SERVICES = visaServicesRaw as VisaServiceEntry[];

export const VISA_SUBCATEGORIES = [
  "Asia & Middle East Visas",
  "Europe, UK, USA & More",
  "e-FRRO Services (India)",
  "OCI Card Services",
] as const;

const VISA_BY_SLUG = new Map<string, VisaServiceEntry>(
  VISA_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getVisaServiceBySlug(
  slug: string
): VisaServiceEntry | undefined {
  return VISA_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getVisaServiceSlugs(): string[] {
  return VISA_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}
