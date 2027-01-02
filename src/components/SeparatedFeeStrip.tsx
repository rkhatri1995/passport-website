import React from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { OFFICIAL_FEE_CHART_URL } from "@/lib/passportServices";

interface SeparatedFeeStripProps {
  govtFee: string;
  serviceCharge: string;
  feeChartUrl?: string;
  feeChartLabel?: string;
  className?: string;
}

export default function SeparatedFeeStrip({
  govtFee,
  serviceCharge,
  feeChartUrl = OFFICIAL_FEE_CHART_URL,
  feeChartLabel = "Official Fee Chart",
  className = "",
}: SeparatedFeeStripProps) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`.trim()}
      aria-label="Separated Official Government Fee and Consultancy Service Charge"
    >
      {/* Block 1: Official Govt Fee */}
      <div className="rounded-2xl bg-[#F1F5F9] border border-[#CBD5E1] p-4 flex flex-col justify-between gap-2">
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#475569]">
            Official Govt Fee (Paid on Portal)
          </span>
          <div className="text-base sm:text-lg font-extrabold text-[#0F172A] mt-1 leading-snug">
            {govtFee}
          </div>
        </div>
        <a
          href={feeChartUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B3A75] underline hover:text-[#082B57] w-fit"
        >
          <span>{feeChartLabel}</span>
          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Block 2: Our Service Charge */}
      <div className="rounded-2xl bg-[#FAF7F2] border border-[#D4AF37]/60 p-4 flex flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B3A75]">
            Our Service Charge (Assistance)
          </span>
          <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0B3A75] text-[#F5D061] text-[10px] font-extrabold tracking-wide">
            <ShieldCheck className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Pay After Work</span>
          </span>
        </div>
        <div>
          <div className="text-base sm:text-lg font-extrabold text-[#0B3A75] leading-snug">
            {serviceCharge}
          </div>
          <p className="text-[11px] text-[#475569] mt-0.5">
            Consultancy fee paid separately after form &amp; slot review.
          </p>
        </div>
      </div>
    </div>
  );
}
