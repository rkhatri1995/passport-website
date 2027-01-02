import React from "react";
import Link from "next/link";
import { ShieldCheck, ExternalLink, ArrowRight } from "lucide-react";

export interface MsmeBadgeProps {
  urn?: string;
  certificateUrl?: string;
  compact?: boolean;
  className?: string;
}

function isValidVerificationUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === "#") return null;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://")
  ) {
    return trimmed;
  }
  return null;
}

export default function MsmeBadge({
  urn,
  certificateUrl,
  compact = false,
  className = "",
}: MsmeBadgeProps) {
  const resolvedUrl = isValidVerificationUrl(certificateUrl);
  // Strict guard: never render unlinked MSME/Udyam text without a real verification URL or route.
  if (!resolvedUrl) return null;

  const trimmedUrn = urn?.trim();
  const isExternal =
    resolvedUrl.startsWith("https://") ||
    resolvedUrl.startsWith("http://") ||
    resolvedUrl.toLowerCase().endsWith(".pdf");

  const badgeContent = (
    <div
      data-msme-badge="true"
      className={`group flex items-center justify-between gap-3 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#0B3A75] transition-colors ${
        compact ? "px-3 py-2" : "px-4 py-3 shadow-xs"
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className={`rounded-lg bg-[#F5F6F8] border border-[#E2E8F0] flex items-center justify-center text-[#0B3A75] shrink-0 ${
            compact ? "w-8 h-8" : "w-9 h-9"
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
        </div>
        <div className="min-w-0 text-left">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-[#0B3A75] leading-tight group-hover:underline">
              Udyam / MSME Registered
            </span>
            {trimmedUrn && (
              <span className="px-1.5 py-0.5 rounded bg-[#F5F6F8] border border-[#E2E8F0] text-[10px] font-mono font-semibold text-[#333333]">
                {trimmedUrn}
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#555555] leading-snug mt-0.5">
            Enterprise registration (not MEA / Govt. endorsement)
          </p>
        </div>
      </div>

      {isExternal ? (
        <ExternalLink
          className="w-3.5 h-3.5 text-[#0B3A75] shrink-0"
          aria-hidden="true"
        />
      ) : (
        <ArrowRight
          className="w-3.5 h-3.5 text-[#0B3A75] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </div>
  );

  if (isExternal) {
    return (
      <a
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75] rounded-xl ${className}`}
      >
        {badgeContent}
      </a>
    );
  }

  return (
    <Link
      href={resolvedUrl}
      className={`block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3A75] rounded-xl ${className}`}
    >
      {badgeContent}
    </Link>
  );
}
