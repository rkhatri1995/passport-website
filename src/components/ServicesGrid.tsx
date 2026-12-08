"use client";

import React from "react";
import PassportServicesBook3D from "./PassportServicesBook3D";
import GovtDocumentServicesBooklet from "./GovtDocumentServicesBooklet";
import { ShieldCheck } from "lucide-react";

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
  onOpenTatkaalChecker: () => void;
}

export default function ServicesGrid({ 
  onSelectService, 
  onOpenTatkaalChecker 
}: ServicesGridProps) {
  return (
    <section id="services" className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto w-full overflow-x-hidden box-border">
      {/* Section Header */}
      <div className="mb-6 sm:mb-8 pb-3 border-b border-neutral-200">
        <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
          Passports & Govt. Official Document Services
        </h2>
      </div>

      {/* 3D Interactive Passport Services Book */}
      <div className="w-full flex justify-center py-2">
        <PassportServicesBook3D
          onSelectService={onSelectService}
          onOpenTatkaalChecker={onOpenTatkaalChecker}
        />
      </div>

      {/* Partition II: Government Official Document Services (Open Booklet) */}
      <div id="govt-services" className="mt-10 pt-8 sm:mt-12 sm:pt-10 border-t border-neutral-200">
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-black border border-neutral-300 text-xs font-mono font-bold mb-3 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-black" />
            <span>NATIONAL CITIZEN DOCUMENTATION DESK</span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-black tracking-tight leading-tight">
            Government Official Document Services
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed max-w-2xl mx-auto">
            Official consular documentation dossiers for PAN, Aadhaar, NRI facilitation, and State Registrar vital certificates.
          </p>
        </div>

        <GovtDocumentServicesBooklet onSelectService={onSelectService} />
      </div>
    </section>
  );
}
