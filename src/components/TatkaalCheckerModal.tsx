"use client";

import React, { useState } from "react";
import { X, CheckCircle2, AlertCircle, ShieldAlert, Zap, ArrowRight } from "lucide-react";

interface TatkaalCheckerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToApply: () => void;
}

const TATKAAL_DOCUMENTS = [
  { id: "aadhaar", label: "Aadhaar Card / E-Aadhaar", popular: true },
  { id: "voter_id", label: "Electors Photo Identity Card (Voter ID / EPIC)", popular: true },
  { id: "pan_card", label: "Permanent Account Number (PAN) Card", popular: true },
  { id: "driving_license", label: "Driving License (Valid in jurisdiction)", popular: true },
  { id: "bank_passbook", label: "Scheduled Commercial Bank / Post Office Passbook (with photo)", popular: true },
  { id: "govt_id", label: "Service Photo ID issued by State / Central Government / PSU", popular: false },
  { id: "student_id", label: "Student Photo ID Card from recognized educational institution", popular: false },
  { id: "pension_order", label: "Pension Payment Order (PPO)", popular: false },
  { id: "arms_license", label: "Arms License issued under Arms Act", popular: false },
  { id: "service_id_pltd", label: "Service Photo ID issued by Public Limited Companies", popular: false },
  { id: "property_deed", label: "Registered Title Deed of Property", popular: false },
  { id: "freedom_fighter", label: "Freedom Fighter Identity Card", popular: false },
  { id: "ration_card", label: "Ration Card (with address and photo)", popular: false },
];

export default function TatkaalCheckerModal({
  isOpen,
  onClose,
  onProceedToApply,
}: TatkaalCheckerModalProps) {
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);

  if (!isOpen) return null;

  const toggleDoc = (id: string) => {
    if (selectedDocs.includes(id)) {
      setSelectedDocs(selectedDocs.filter((d) => d !== id));
    } else {
      setSelectedDocs([...selectedDocs, id]);
    }
  };

  const count = selectedDocs.length;
  const isEligible = count >= 3;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-neutral-300 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-black">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-2 text-black font-mono text-xs font-bold uppercase tracking-wider">
          <Zap className="w-4 h-4 text-black" />
          <span>OFFICIAL MEA STATUTORY EVALUATION</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-black">
          Tatkaal &quot;3 Out of 13&quot; Document Rule Checker
        </h3>
        <p className="text-xs sm:text-sm text-neutral-600 mt-1 mb-6">
          Under Ministry of External Affairs regulations, an applicant must produce at least <strong>3 documents</strong> from this list to qualify for priority 1–3 day Tatkaal processing.
        </p>

        {/* Progress Tracker Bar */}
        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-neutral-300 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono text-neutral-600 font-semibold">DOCUMENTS SELECTED:</div>
            <div className="text-xl font-black text-black flex items-baseline gap-1">
              <span>{count}</span>
              <span className="text-neutral-500 text-sm font-normal">/ 3 Required</span>
            </div>
          </div>

          <div>
            {isEligible ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>QUALIFIED FOR TATKAAL (1-3 DAYS)</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-300 text-black text-xs font-semibold">
                <AlertCircle className="w-4 h-4 text-black" />
                <span>Select {3 - count} more to qualify</span>
              </div>
            )}
          </div>
        </div>

        {/* 13 Checklist Items */}
        <div className="space-y-2 mb-6">
          <div className="text-xs font-bold text-black uppercase tracking-wider mb-2">
            Select the valid documents you currently possess:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {TATKAAL_DOCUMENTS.map((doc, idx) => {
              const isChecked = selectedDocs.includes(doc.id);
              return (
                <button
                  key={doc.id}
                  onClick={() => toggleDoc(doc.id)}
                  className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-start gap-2.5 transition-all ${
                    isChecked
                      ? "bg-black text-white border-black shadow-sm"
                      : "bg-white text-black border-neutral-300 hover:border-black"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                      isChecked
                        ? "bg-white border-white text-black"
                        : "border-neutral-400 bg-neutral-100"
                    }`}
                  >
                    {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <span className={isChecked ? "text-white" : "text-black"}>
                      {idx + 1}. {doc.label}
                    </span>
                    {doc.popular && (
                      <span className={`block text-[10px] font-mono mt-0.5 ${isChecked ? "text-neutral-300" : "text-neutral-500"}`}>
                        Commonly furnished
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Warning Callout regarding Ineligibility */}
        <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-[11px] text-neutral-700 flex items-start gap-2.5 mb-6">
          <ShieldAlert className="w-4 h-4 text-black shrink-0 mt-0.5" />
          <span>
            <strong>Note on Exceptions:</strong> Major name changes, applicants with adverse police records, or complex single-parent disputes cannot be processed under Tatkaal and must use the Normal scheme.
          </span>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-neutral-200">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white border border-neutral-300 hover:bg-neutral-100 text-black text-xs font-semibold transition-colors"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onProceedToApply();
            }}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all bg-black hover:bg-neutral-800 text-white shadow-md"
          >
            <span>{isEligible ? "Book Tatkaal Slot Now" : "Apply for Normal Scheme"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
