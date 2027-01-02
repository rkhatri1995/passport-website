import panServicesRaw from "@/data/panServices.json";
import type { PassportServiceEntry } from "@/lib/passportServices";

export const OFFICIAL_PAN_PORTAL_URL = "https://www.protean-tinpan.com";

export type PanServiceEntry = PassportServiceEntry;

export const PAN_SERVICES = panServicesRaw as PanServiceEntry[];

const PAN_BY_SLUG = new Map<string, PanServiceEntry>(
  PAN_SERVICES.map((s) => [s.slug.replace(/^\/+/, ""), s])
);

export function getPanServiceBySlug(
  slug: string
): PanServiceEntry | undefined {
  return PAN_BY_SLUG.get(slug.replace(/^\/+/, ""));
}

export function getPanServiceSlugs(): string[] {
  return PAN_SERVICES.map((s) => s.slug.replace(/^\/+/, ""));
}
