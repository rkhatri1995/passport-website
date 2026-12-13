export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/rahulcs690";

export interface CalendlyContext {
  service?: string;
  source?: string;
}

export function buildCalendlyEmbedUrl(context?: CalendlyContext): string {
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    background_color: "faf7f2",
    text_color: "0f172a",
    primary_color: "000000",
  });

  if (context?.source || context?.service) {
    params.set("utm_source", "thepassportsexperts");
    params.set("utm_medium", "website");
    if (context.service) params.set("utm_campaign", context.service);
    if (context.source) params.set("utm_content", context.source);
  }

  return `${CALENDLY_URL}?${params.toString()}`;
}
