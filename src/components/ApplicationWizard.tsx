"use client";

import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { 
  X, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Upload, 
  MapPin, 
  MessageSquare,
  Sparkles,
  Check,
  BookOpen,
  Zap,
  RotateCw,
  Users,
  AlertTriangle,
  ShieldCheck,
  FileBadge,
  CreditCard,
  Clock,
  Layers,
  User,
  Mail,
  Shield,
  Lock,
  AlertCircle,
  ChevronDown
} from "lucide-react";

interface ApplicationWizardProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  onApplicationCreated?: (appData: {
    refId: string;
    name: string;
    service: string;
    phone: string;
    scheme: string;
  }) => void;
}

interface ServiceItem {
  id: string;
  name: string;
  timeline: string;
  fee: string;
  desc: string;
  category: "passport" | "ancillary";
  badge?: string;
  icon: React.ElementType;
}

const SERVICES_LIST: ServiceItem[] = [
  { 
    id: "fresh", 
    name: "Fresh / Normal Passport", 
    timeline: "10-20 Days", 
    fee: "₹2,500+", 
    desc: "First-time applicants & adult standard issue", 
    category: "passport",
    icon: BookOpen 
  },
  { 
    id: "tatkaal", 
    name: "Tatkaal Fast-Track Passport", 
    timeline: "1-3 Days", 
    fee: "₹5,000+", 
    desc: "Emergency 24-72h priority dispatch & verification", 
    badge: "URGENT",
    category: "passport",
    icon: Zap 
  },
  { 
    id: "renewal", 
    name: "Passport Renewal / Re-issue", 
    timeline: "Standard or Tatkaal", 
    fee: "₹2,500+", 
    desc: "Expired validity, exhausted pages, or address change", 
    category: "passport",
    icon: RotateCw 
  },
  { 
    id: "minor", 
    name: "Minor Passport (<18 Yrs)", 
    timeline: "5-15 Days", 
    fee: "₹1,750+", 
    desc: "5-year validity with Annexure D parental consent", 
    category: "passport",
    icon: Users 
  },
  { 
    id: "lost_damaged", 
    name: "Lost / Damaged Passport", 
    timeline: "15-25 Days", 
    fee: "₹5,000+", 
    desc: "Lost report, Annexure F & duplicate re-issue dossier", 
    category: "passport",
    icon: AlertTriangle 
  },
  { 
    id: "pcc", 
    name: "Police Clearance Certificate (PCC)", 
    timeline: "7-14 Days", 
    fee: "₹750", 
    desc: "Immigration, employment & overseas study visas", 
    category: "ancillary",
    icon: ShieldCheck 
  },
  { 
    id: "gazette", 
    name: "Gazette Notification / Name Change", 
    timeline: "3-4 Weeks", 
    fee: "Consult", 
    desc: "Official central gazette publication & legal affidavit", 
    category: "ancillary",
    icon: FileBadge 
  },
  { 
    id: "pan_aadhaar", 
    name: "PAN & Aadhaar Update", 
    timeline: "3-7 Days", 
    fee: "Consult", 
    desc: "Demographic correction, DoB, phone & address update", 
    category: "ancillary",
    icon: CreditCard 
  },
];

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

export default function ApplicationWizard({
  isOpen,
  onClose,
  initialService,
  onApplicationCreated,
}: ApplicationWizardProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("fresh");
  const [filterCategory, setFilterCategory] = useState<"all" | "passport" | "ancillary">("all");
  const scheme = "normal";
  const [bookletPages, setBookletPages] = useState<36 | 60>(36);

  // Sync initialService when provided or reopened
  useEffect(() => {
    if (initialService) {
      const match = SERVICES_LIST.find((s) => 
        s.id === initialService || 
        s.name.toLowerCase().includes(initialService.toLowerCase()) || 
        initialService.toLowerCase().includes(s.name.toLowerCase())
      );
      if (match) {
        setSelectedService(match.id);
        if (match.category !== "passport") {
          setFilterCategory("all");
        }
      }
    }
  }, [initialService, isOpen]);

  // Applicant Data
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "Sonipat Hub (POPSK Walk-in)",
    age: "adult_18_60",
    vettingPreference: "digital_upload",
  });

  // Validation States
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [showErrorBanner, setShowErrorBanner] = useState(false);

  const [generatedRefId, setGeneratedRefId] = useState("");

  if (!isOpen) return null;

  const currentServiceObj =
    SERVICES_LIST.find((s) => s.id === selectedService) || SERVICES_LIST[0];

  const filteredServices = filterCategory === "all"
    ? SERVICES_LIST
    : SERVICES_LIST.filter(s => s.category === filterCategory);

  // ==========================================
  // SECURITY & VALIDATION FUNCTIONS
  // ==========================================
  const validatePhone = (val: string): string => {
    const cleaned = val.replace(/\D/g, "");
    if (!cleaned) {
      return "Mobile number cannot be empty.";
    }
    if (cleaned === "0" || cleaned.startsWith("0")) {
      return "Mobile number cannot start with 0.";
    }
    if (cleaned.length < 10) {
      return `Enter complete 10-digit mobile number (${cleaned.length}/10 entered).`;
    }
    if (cleaned.length > 10) {
      return "Mobile number cannot be greater than 10 digits.";
    }
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      return "Mobile number must start with 6, 7, 8, or 9 (Indian telecom standard).";
    }
    if (/^(\d)\1{9}$/.test(cleaned)) {
      return "Invalid mobile number (all repeating digits are not permitted).";
    }
    return "";
  };

  const validateEmail = (val: string): string => {
    const trimmed = val.trim();
    if (!trimmed) {
      return "Email address is required for official dossier & slot confirmation.";
    }
    if (!trimmed.includes("@")) {
      return "Email must contain an '@' symbol (e.g. name@gmail.com).";
    }
    if (trimmed.startsWith("@")) {
      return "Email username is missing before '@'.";
    }
    const parts = trimmed.split("@");
    if (parts.length > 2) {
      return "Email contains multiple '@' characters.";
    }
    const domain = parts[1];
    if (!domain || !domain.includes(".")) {
      return "Email domain must contain a valid extension like .com (e.g. name@gmail.com).";
    }
    if (domain.endsWith(".")) {
      return "Email domain cannot end with a dot.";
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(trimmed)) {
      return "Please enter a valid email format (e.g., name@gmail.com or name@domain.com).";
    }
    return "";
  };

  const validateFullName = (val: string): string => {
    const trimmed = val.trim();
    if (!trimmed) {
      return "Full name is required as per government Aadhaar records.";
    }
    if (trimmed.length < 3) {
      return "Full name must be at least 3 characters long.";
    }
    if (!/^[a-zA-Z\s.]{3,60}$/.test(trimmed)) {
      return "Full name should only contain letters, spaces, and periods.";
    }
    return "";
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Only permit digits, cap at 10 digits strictly
    const rawVal = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData(prev => ({ ...prev, phone: rawVal }));
    setTouched(prev => ({ ...prev, phone: true }));

    const err = validatePhone(rawVal);
    setErrors(prev => ({ ...prev, phone: err }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, email: val }));
    setTouched(prev => ({ ...prev, email: true }));

    const err = validateEmail(val);
    setErrors(prev => ({ ...prev, email: err }));
  };

  const handleFullNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, fullName: val }));
    setTouched(prev => ({ ...prev, fullName: true }));

    const err = validateFullName(val);
    setErrors(prev => ({ ...prev, fullName: err }));
  };

  const handleQuickDomain = (domain: string) => {
    let base = formData.email.trim();
    if (base.includes("@")) {
      base = base.split("@")[0];
    }
    if (!base) base = "applicant";
    const newEmail = `${base}${domain}`;
    setFormData(prev => ({ ...prev, email: newEmail }));
    setTouched(prev => ({ ...prev, email: true }));
    setErrors(prev => ({ ...prev, email: validateEmail(newEmail) }));
  };

  const handleNextStep = () => {
    // SECURITY VALIDATION GATE FOR STEP 2
    if (step === 2) {
      const nameErr = validateFullName(formData.fullName);
      const phoneErr = validatePhone(formData.phone);
      const emailErr = validateEmail(formData.email);

      const newErrors: FormErrors = {};
      if (nameErr) newErrors.fullName = nameErr;
      if (phoneErr) newErrors.phone = phoneErr;
      if (emailErr) newErrors.email = emailErr;

      setErrors(newErrors);
      setTouched({ fullName: true, phone: true, email: true });

      if (nameErr || phoneErr || emailErr) {
        setShowErrorBanner(true);
        return; // BLOCK PROGRESSION!
      }
      setShowErrorBanner(false);
    }

    if (step === 3) {
      const newRefId = `TPE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setGeneratedRefId(newRefId);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#0e203d", "#e2c275", "#ffffff"],
        });
      } catch {}

      if (onApplicationCreated) {
        onApplicationCreated({
          refId: newRefId,
          name: formData.fullName || "Applicant",
          service: currentServiceObj.name,
          phone: `+91 ${formData.phone}`,
          scheme,
        });
      }
      setStep(4);
    } else {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setShowErrorBanner(false);
      setStep(step - 1);
    }
  };

  const getWhatsAppMessage = () => {
    return encodeURIComponent(
      `Hello The Passports Experts,\n\n` +
      `I have submitted an intake application on your website.\n` +
      `Reference Code: ${generatedRefId}\n` +
      `Service: ${currentServiceObj.name} (${bookletPages} Pages)\n` +
      `Applicant: ${formData.fullName}\n` +
      `Mobile: +91 ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Jurisdiction: ${formData.city}\n\n` +
      `Please review my documents and confirm my PSK appointment slot.`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-[#e4dfd5] rounded-2xl shadow-[0_24px_50px_-12px_rgba(0,0,0,0.25)] p-5 sm:p-7 max-h-[92vh] overflow-y-auto text-[#0e203d]">
        
        {/* Wizard Header Bar: Clean 2-column flex layout so close button never overlaps */}
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] font-mono font-bold text-neutral-800">
              <Sparkles className="w-3 h-3 text-[#0e203d]" />
              <span>STEP {step} OF 4</span>
            </div>
            <span className="hidden sm:inline-block text-xs font-bold text-neutral-300 font-mono">/</span>
            <span className="text-xs font-bold text-neutral-600">
              {step === 1 && "Service Selection"}
              {step === 2 && "Applicant Profile & Security"}
              {step === 3 && "Document Vetting"}
              {step === 4 && "Application Confirmed"}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Stepper Bar */}
        <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden flex mb-5 border border-neutral-200/50">
          <div 
            className="bg-[#0e203d] h-full transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* ========================================================= */}
        {/* STEP 1: SERVICE & BOOKLET SELECTION                       */}
        {/* ========================================================= */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase font-bold text-[#8a7b5f] mb-1">
                <span>Official Consular Catalog</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#0e203d] font-serif tracking-tight">
                Select Your Required Service
              </h3>
              <p className="text-xs text-neutral-600 mt-0.5">
                Choose the passport issuance or official document service you need assistance with.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button
                type="button"
                onClick={() => setFilterCategory("all")}
                className={`px-3 py-1 rounded-full font-bold text-[11px] transition-all cursor-pointer ${
                  filterCategory === "all" 
                    ? "bg-[#0e203d] text-white shadow-sm" 
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                All Services ({SERVICES_LIST.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterCategory("passport")}
                className={`px-3 py-1 rounded-full font-bold text-[11px] transition-all cursor-pointer ${
                  filterCategory === "passport" 
                    ? "bg-[#0e203d] text-white shadow-sm" 
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                Passports ({SERVICES_LIST.filter(s => s.category === "passport").length})
              </button>
              <button
                type="button"
                onClick={() => setFilterCategory("ancillary")}
                className={`px-3 py-1 rounded-full font-bold text-[11px] transition-all cursor-pointer ${
                  filterCategory === "ancillary" 
                    ? "bg-[#0e203d] text-white shadow-sm" 
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                Certificates &amp; Updates ({SERVICES_LIST.filter(s => s.category === "ancillary").length})
              </button>
            </div>

            {/* Enhanced Service Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[330px] overflow-y-auto pr-1">
              {filteredServices.map((srv) => {
                const isSelected = selectedService === srv.id;
                const Icon = srv.icon;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setSelectedService(srv.id)}
                    className={`group relative p-3 sm:p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[96px] ${
                      isSelected
                        ? "bg-[#0e203d] text-white border-[#0e203d] shadow-md ring-2 ring-[#0e203d]/30 scale-[1.01]"
                        : "bg-white text-[#0e203d] border-neutral-200 hover:border-[#0e203d]/60 hover:shadow-sm hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 w-full">
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                          isSelected ? "bg-white/10 text-[#e2c275]" : "bg-neutral-100 text-[#0e203d] group-hover:bg-neutral-200"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className={`font-bold text-xs sm:text-[13px] leading-tight ${isSelected ? "text-white" : "text-[#0e203d]"}`}>
                              {srv.name}
                            </span>
                            {srv.badge && (
                              <span className={`px-1.5 py-0.2 rounded text-[8px] font-mono font-bold tracking-wider ${
                                isSelected ? "bg-[#e2c275] text-[#0e203d]" : "bg-red-600 text-white"
                              }`}>
                                {srv.badge}
                              </span>
                            )}
                          </div>
                          <p className={`text-[11px] leading-snug line-clamp-1 mt-0.5 ${
                            isSelected ? "text-neutral-300" : "text-neutral-500"
                          }`}>
                            {srv.desc}
                          </p>
                        </div>
                      </div>

                      {/* Selected Radio Indicator */}
                      <div className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center transition-all mt-0.5 ${
                        isSelected 
                          ? "bg-[#e2c275] text-[#0e203d]" 
                          : "border-2 border-neutral-300 group-hover:border-neutral-400"
                      }`}>
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>
                    </div>

                    {/* Bottom Row: Timeline & Fee */}
                    <div className="flex items-center justify-between pt-2.5 mt-2 border-t w-full border-inherit/40 text-[11px]">
                      <span className={`font-mono text-[10px] flex items-center gap-1 ${
                        isSelected ? "text-neutral-300" : "text-neutral-500"
                      }`}>
                        <Clock className="w-3 h-3 opacity-70" />
                        <span>{srv.timeline}</span>
                      </span>
                      <span className={`font-mono font-bold text-xs ${
                        isSelected ? "text-[#e2c275]" : "text-[#0e203d]"
                      }`}>
                        {srv.fee}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Passport Booklet Page Capacity Option */}
            {currentServiceObj.category === "passport" && (
              <div className="pt-2 border-t border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-[#FAF7F2] p-3 rounded-xl border border-[#e8e2d5]">
                  <div>
                    <span className="text-xs font-bold text-[#0e203d] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0e203d]" />
                      <span>Passport Booklet Page Capacity</span>
                    </span>
                    <p className="text-[11px] text-neutral-600 mt-0.5">
                      Standard 36 pages is ideal for 95% of travellers. 60 pages is for frequent business flyers.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setBookletPages(36)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                        bookletPages === 36
                          ? "bg-[#0e203d] text-white border-[#0e203d] shadow-sm"
                          : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-400"
                      }`}
                    >
                      36 Pages
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookletPages(60)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                        bookletPages === 60
                          ? "bg-[#0e203d] text-white border-[#0e203d] shadow-sm"
                          : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-400"
                      }`}
                    >
                      60 Pages (+₹1,000)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 2: APPLICANT PROFILE WITH STRICT SECURITY & UI       */}
        {/* ========================================================= */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase font-bold text-[#8a7b5f] mb-1">
                  <span>Official Citizen Verification</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0e203d] font-serif tracking-tight">
                  Applicant Particulars
                </h3>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Details are submitted to the official Consular Jurisdiction for appointment reservation and mandatory police verification.
                </p>
              </div>

              {/* Security Shield Badge */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-bold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <Lock className="w-3 h-3 text-emerald-700" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>

            {/* Error Banner when validation fails on Continue */}
            {showErrorBanner && Object.values(errors).some(Boolean) && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5 animate-in fade-in duration-200 shadow-sm">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span className="font-semibold">
                  Please resolve the highlighted security errors in your mobile or email particulars to proceed.
                </span>
              </div>
            )}

            <div className="space-y-3.5 pt-1">
              {/* Field 1: Full Legal Name */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-[#0e203d] flex items-center gap-1">
                    <span>Full Legal Name (As on Aadhaar Card)</span>
                    <span className="text-red-500 font-bold">*</span>
                  </label>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider font-semibold">
                    Government Photo ID
                  </span>
                </div>

                <div className="relative flex items-center">
                  <div className="absolute left-3 text-neutral-400 pointer-events-none">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={handleFullNameChange}
                    onBlur={() => setTouched(prev => ({ ...prev, fullName: true }))}
                    className={`w-full pl-9 pr-10 py-2.5 rounded-xl text-xs font-medium transition-all outline-none ${
                      touched.fullName && errors.fullName
                        ? "bg-red-50/50 border border-red-400 text-black focus:border-red-500 focus:ring-1 focus:ring-red-400"
                        : touched.fullName && !errors.fullName && formData.fullName.length >= 3
                        ? "bg-[#FAF7F2] border border-emerald-400 text-black focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                        : "bg-[#FAF7F2] border border-neutral-300 text-black focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                    }`}
                  />
                  {/* Validation Icon */}
                  <div className="absolute right-3">
                    {touched.fullName && errors.fullName && (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    {touched.fullName && !errors.fullName && formData.fullName.length >= 3 && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    )}
                  </div>
                </div>

                {touched.fullName && errors.fullName ? (
                  <p className="text-[11px] font-medium text-red-600 flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                ) : (
                  <p className="text-[10px] text-neutral-500 mt-1">
                    Must match your Aadhaar card or 10th matriculation certificate exactly.
                  </p>
                )}
              </div>

              {/* Field 2 & 3: Mobile (Strictly 10-Digits, No 0, Indian Format) & Email (Strict Format) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Mobile Number */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-[#0e203d] flex items-center gap-1">
                      <span>Mobile Number</span>
                      <span className="text-red-500 font-bold">*</span>
                    </label>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                      formData.phone.length === 10 && !errors.phone
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-neutral-100 text-neutral-600"
                    }`}>
                      {formData.phone.length}/10 Digits
                    </span>
                  </div>

                  <div className="relative flex items-center">
                    {/* Fixed Indian Country Code Prefix */}
                    <div className="absolute left-1.5 top-1.5 bottom-1.5 flex items-center gap-1 px-2 rounded-lg bg-neutral-200/70 border border-neutral-300 text-xs font-mono font-bold text-[#0e203d] select-none">
                      <span>🇮🇳</span>
                      <span>+91</span>
                    </div>

                    <input
                      type="tel"
                      inputMode="numeric"
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
                      className={`w-full pl-[78px] pr-9 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all outline-none ${
                        touched.phone && errors.phone
                          ? "bg-red-50/50 border border-red-400 text-black focus:border-red-500 focus:ring-1 focus:ring-red-400"
                          : formData.phone.length === 10 && !errors.phone
                          ? "bg-[#FAF7F2] border border-emerald-400 text-black focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                          : "bg-[#FAF7F2] border border-neutral-300 text-black focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                      }`}
                    />

                    {/* Validation Icon */}
                    <div className="absolute right-3">
                      {touched.phone && errors.phone && (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                      {formData.phone.length === 10 && !errors.phone && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                  </div>

                  {touched.phone && errors.phone ? (
                    <p className="text-[11px] font-medium text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  ) : (
                    <p className="text-[10px] text-neutral-500 mt-1 flex items-center gap-1">
                      <Lock className="w-3 h-3 text-neutral-400 shrink-0" />
                      <span>10-digit number starting with 6, 7, 8, or 9 (no 0 prefix).</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-[#0e203d] flex items-center gap-1">
                      <span>Email Address</span>
                      <span className="text-red-500 font-bold">*</span>
                    </label>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider font-semibold">
                      Slip &amp; Barcode
                    </span>
                  </div>

                  <div className="relative flex items-center">
                    <div className="absolute left-3 text-neutral-400 pointer-events-none">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      placeholder="e.g. rahul@gmail.com"
                      value={formData.email}
                      onChange={handleEmailChange}
                      onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
                      className={`w-full pl-9 pr-9 py-2.5 rounded-xl text-xs font-medium transition-all outline-none ${
                        touched.email && errors.email
                          ? "bg-red-50/50 border border-red-400 text-black focus:border-red-500 focus:ring-1 focus:ring-red-400"
                          : touched.email && !errors.email && formData.email.length > 5
                          ? "bg-[#FAF7F2] border border-emerald-400 text-black focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                          : "bg-[#FAF7F2] border border-neutral-300 text-black focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d]"
                      }`}
                    />

                    {/* Validation Icon */}
                    <div className="absolute right-3">
                      {touched.email && errors.email && (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                      {touched.email && !errors.email && formData.email.length > 5 && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                  </div>

                  {/* Quick Domain Autocomplete Chips */}
                  <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                    <span className="text-[10px] text-neutral-400 font-medium">Quick domain:</span>
                    {["@gmail.com", "@yahoo.com", "@outlook.com"].map((dom) => (
                      <button
                        key={dom}
                        type="button"
                        onClick={() => handleQuickDomain(dom)}
                        className="px-1.5 py-0.5 rounded bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 text-[10px] font-mono text-neutral-700 transition-colors cursor-pointer"
                      >
                        {dom}
                      </button>
                    ))}
                  </div>

                  {touched.email && errors.email && (
                    <p className="text-[11px] font-medium text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Field 4 & 5: Jurisdiction Hub & Age Group */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-xs font-bold text-[#0e203d] block mb-1">
                    City / Jurisdiction Hub
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3 text-neutral-400 pointer-events-none">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs focus:outline-none focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d] font-bold transition-all cursor-pointer appearance-none"
                    >
                      <option value="Sonipat Hub (POPSK Walk-in)">Sonipat Hub (POPSK Walk-in)</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Panipat / Karnal / Haryana">Panipat / Karnal / Haryana</option>
                      <option value="Other Pan-India">Other State (Pan-India Online)</option>
                    </select>
                    <div className="absolute right-3 pointer-events-none text-neutral-500">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0e203d] block mb-1">
                    Applicant Age Group
                  </label>
                  <div className="relative flex items-center">
                    <div className="absolute left-3 text-neutral-400 pointer-events-none">
                      <Users className="w-4 h-4" />
                    </div>
                    <select
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs focus:outline-none focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d] font-bold transition-all cursor-pointer appearance-none"
                    >
                      <option value="minor_under_15">Minor (Under 15 Yrs)</option>
                      <option value="teen_15_18">Teenager (15 - 18 Yrs)</option>
                      <option value="adult_18_60">Adult (18 - 60 Yrs)</option>
                      <option value="senior_60_plus">Senior Citizen (60+ Yrs - 10% Rebate)</option>
                    </select>
                    <div className="absolute right-3 pointer-events-none text-neutral-500">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Government Data Protection Trust Notice */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF7F2] border border-[#e5dfd3] text-neutral-700 text-[11px] leading-relaxed shadow-sm mt-1">
                <Shield className="w-4 h-4 text-[#0e203d] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0e203d]">Official MEA Data Privacy: </span>
                  Your mobile number and email are encrypted and transmitted exclusively to the Ministry of External Affairs and Passport Seva Kendra for appointment scheduling and police clearance coordination. We enforce a strict zero-spam protocol.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 3: DOCUMENT VETTING PREFERENCE                       */}
        {/* ========================================================= */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase font-bold text-[#8a7b5f] mb-1">
                <span>Document Pre-Check</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#0e203d] font-serif tracking-tight">
                Document Vetting Preference
              </h3>
              <p className="text-xs text-neutral-600 mt-0.5">
                To help reduce avoidable errors at the Passport Seva Kendra, our team conducts a 1-on-1 document check. How would you prefer to submit proofs?
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {[
                {
                  id: "digital_upload",
                  title: "Secure Online Document Intake (Fastest)",
                  desc: "Share soft copies of Aadhaar, 10th marksheet, or old passport securely for our officer's pre-audit.",
                  icon: Upload,
                  badge: "RECOMMENDED",
                },
                {
                  id: "office_walkin",
                  title: "Walk-in to Sonipat Hub (Next to POPSK)",
                  desc: "Visit our office at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001. We physically review and notarize all documents.",
                  icon: MapPin,
                  badge: "LOCAL HUB",
                },
                {
                  id: "whatsapp_review",
                  title: "Instant 1-on-1 WhatsApp Review",
                  desc: "Send your document photos directly to our senior documentation officer over encrypted WhatsApp.",
                  icon: MessageSquare,
                  badge: "INSTANT",
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const isSelected = formData.vettingPreference === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, vettingPreference: opt.id })}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0e203d] text-white border-[#0e203d] shadow-md ring-2 ring-[#0e203d]/30"
                        : "bg-white text-[#0e203d] border-neutral-200 hover:border-[#0e203d]/60 hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${
                      isSelected ? "bg-white/10 border-white/20 text-[#e2c275]" : "bg-neutral-100 border-neutral-200 text-[#0e203d]"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs ${isSelected ? "text-white" : "text-[#0e203d]"}`}>{opt.title}</span>
                        {opt.badge && (
                          <span className={`px-1.5 py-0.2 rounded text-[8px] font-mono font-bold tracking-wider ${
                            isSelected ? "bg-[#e2c275] text-[#0e203d]" : "bg-neutral-100 text-neutral-700 border border-neutral-300"
                          }`}>
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      <p className={`text-[11px] mt-1 leading-relaxed ${isSelected ? "text-neutral-300" : "text-neutral-600"}`}>
                        {opt.desc}
                      </p>
                    </div>

                    <div className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center transition-all mt-1 ${
                      isSelected 
                        ? "bg-[#e2c275] text-[#0e203d]" 
                        : "border-2 border-neutral-300"
                    }`}>
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* STEP 4: SUCCESS CONFIRMATION                              */}
        {/* ========================================================= */}
        {step === 4 && (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>

            <div>
              <div className="text-xs font-mono text-[#8a7b5f] font-bold uppercase tracking-widest">
                APPLICATION INTAKE RECORDED
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#0e203d] font-serif mt-1">
                Your Application is Ready for Review!
              </h3>
              <p className="text-xs text-neutral-600 mt-1 max-w-md mx-auto">
                A senior documentation officer has been assigned to your case for appointment slot reserving and document vetting.
              </p>
            </div>

            {/* Tracking Reference Badge */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#e2dac8] max-w-sm mx-auto font-mono text-center shadow-inner">
              <div className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">CASE TRACKING REFERENCE</div>
              <div className="text-2xl font-black text-[#0e203d] tracking-wider my-1">
                {generatedRefId}
              </div>
              <div className="text-[11px] text-neutral-700 font-bold">
                {currentServiceObj.name} · {bookletPages} Pages
              </div>
            </div>

            {/* Next Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/917082942901?text=${getWhatsAppMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>Confirm over WhatsApp (Instant)</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white border border-neutral-300 hover:border-[#0e203d] text-[#0e203d] font-bold text-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* WIZARD FOOTER NAVIGATION                                  */}
        {/* ========================================================= */}
        {step < 4 && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-5 mt-5 border-t border-neutral-200">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="px-4 py-2.5 rounded-xl bg-white border border-neutral-300 text-[#0e203d] text-xs font-bold hover:bg-neutral-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-neutral-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Selected: <strong className="text-[#0e203d]">{currentServiceObj.name}</strong></span>
              </div>
            )}

            <button
              type="button"
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all hover:translate-x-0.5 cursor-pointer"
            >
              <span>{step === 3 ? "Submit & Generate Code" : "Continue"}</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
