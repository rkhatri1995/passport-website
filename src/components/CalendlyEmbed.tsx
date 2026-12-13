"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Loader2 } from "lucide-react";
import { buildCalendlyEmbedUrl, CALENDLY_URL, type CalendlyContext } from "@/lib/calendly";

interface CalendlyEmbedProps {
  context?: CalendlyContext;
  title?: string;
  className?: string;
  iframeClassName?: string;
}

export default function CalendlyEmbed({
  context,
  title = "Schedule a consultation call via Calendly",
  className = "w-full h-full min-h-[650px]",
  iframeClassName = "w-full h-full min-h-[650px] border-0",
}: CalendlyEmbedProps) {
  const [embedUrl, setEmbedUrl] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const hostname =
      typeof window !== "undefined" ? window.location.hostname : "thepassportsexperts.com";
    const base = buildCalendlyEmbedUrl(context);
    const url = new URL(base);
    url.searchParams.set("embed_domain", hostname);
    url.searchParams.set("embed_type", "Inline");
    setEmbedUrl(url.toString());
  }, [context]);

  return (
    <div className={`relative bg-[#FAF7F2] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center pointer-events-none">
          <Loader2 className="w-6 h-6 animate-spin text-black" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-semibold text-neutral-700">
            Loading Calendly time slots…
          </p>
        </div>
      )}

      {embedUrl && (
        <iframe
          title={title}
          src={embedUrl}
          onLoad={() => setIsLoaded(true)}
          className={`relative z-10 ${iframeClassName}`}
          allow="payment"
        />
      )}

      <div className="sr-only">
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          Open Calendly directly <ExternalLink className="w-3 h-3 inline" />
        </a>
      </div>
    </div>
  );
}
