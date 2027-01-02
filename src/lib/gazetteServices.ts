import gazetteServicesRaw from "@/data/gazetteServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export const OFFICIAL_GAZETTE_GUIDELINES_URL =
  "https://deptpub.gov.in/document-category/con-guidelines/";

export type GazetteServiceEntry = PassportServiceEntry;

export const GAZETTE_SERVICES = gazetteServicesRaw as GazetteServiceEntry[];

export const GAZETTE_SUBCATEGORIES = [
  "Adult Name & Surname",
  "Minor & Child Gazette",
  "Document Correction & Special",
  "Newspaper Advertisement",
] as const;

const GAZETTE_BY_SLUG = new Map<string, GazetteServiceEntry>(
  GAZETTE_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getGazetteServiceBySlug(
  slug: string
): GazetteServiceEntry | undefined {
  return GAZETTE_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getGazetteServiceSlugs(): string[] {
  return GAZETTE_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}
