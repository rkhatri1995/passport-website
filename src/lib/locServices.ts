import locServicesRaw from "@/data/locServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export type LocServiceEntry = PassportServiceEntry & {
  hideGovtFee?: boolean;
};

export const LOC_SERVICES = locServicesRaw as LocServiceEntry[];

export const LOC_SUBCATEGORIES = [
  "LOC Check & Airport Response",
  "LOC Removal & Quashing",
  "Court Travel Permission",
] as const;

const LOC_BY_SLUG = new Map<string, LocServiceEntry>(
  LOC_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getLocServiceBySlug(slug: string): LocServiceEntry | undefined {
  return LOC_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getLocServiceSlugs(): string[] {
  return LOC_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}
