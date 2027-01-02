import apostilleServicesRaw from "@/data/apostilleServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export const OFFICIAL_MEA_APOSTILLE_URL =
  "https://www.mea.gov.in/apostille-menu";

export type ApostilleServiceEntry = PassportServiceEntry;

export const APOSTILLE_SERVICES =
  apostilleServicesRaw as ApostilleServiceEntry[];

export const NON_CORE_APOSTILLE_SERVICES = APOSTILLE_SERVICES.filter(
  (s) => !s.isExistingCoreRoute
);

export const APOSTILLE_SUBCATEGORIES = [
  "MEA Apostille (Hague)",
  "Non-Hague & Embassy",
  "State HRD & Home Dept",
  "Notary & Legal",
] as const;

const APOSTILLE_BY_SLUG = new Map<string, ApostilleServiceEntry>(
  APOSTILLE_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getApostilleServiceBySlug(
  slug: string
): ApostilleServiceEntry | undefined {
  return APOSTILLE_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getNonCoreApostilleServiceSlugs(): string[] {
  return NON_CORE_APOSTILLE_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}
