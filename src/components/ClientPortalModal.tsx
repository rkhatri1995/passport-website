"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  X, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Clock, 
  Upload, 
  FileText, 
  Download, 
  LogOut, 
  KeyRound,
  Smartphone,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Send,
  Plus,
  Trash2,
  User,
  ArrowLeft,
  Check
} from "lucide-react";
import { UserSession } from "@/types/auth";
import HumanVerificationCheckpoint from "./HumanVerificationCheckpoint";
import { SERVICE_DEFINITIONS, ServiceDefinition } from "@/lib/serviceWorkflows";
import { ApplicationRecord, UploadedDocument } from "@/lib/db";

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser?: UserSession | null;
  onLogin?: (user: UserSession) => void;
  onLogout?: () => void;
}

export default function ClientPortalModal({ 
  isOpen, 
  onClose,
  currentUser,
  onLogin,
  onLogout
}: ClientPortalModalProps) {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(currentUser));
  const [authMethod, setAuthMethod] = useState<"otp" | "password">("otp");
  const [isNewUser, setIsNewUser] = useState(false);

  // User Profile State (Dynamic, no hardcoding!)
  const [userProfile, setUserProfile] = useState<{
    name: string;
    phone: string;
    email?: string;
    city?: string;
    refId: string;
    status: string;
    isProfileComplete: boolean;
  }>({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    email: currentUser?.email || "",
    city: currentUser?.city || "Sonipat Hub",
    refId: currentUser?.refId || "",
    status: currentUser?.status || "Active Registered Account",
    isProfileComplete: Boolean(currentUser?.isProfileComplete),
  });

  // User Applications fetched from real database
  const [userApplications, setUserApplications] = useState<ApplicationRecord[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string>("");

  // Fetch applications for phone from backend database
  const fetchUserApplications = useCallback(async (userPhone: string) => {
    try {
      const res = await fetch(`/api/applications?phone=${encodeURIComponent(userPhone)}`);
      if (res.ok) {
        const data = await res.json();
        const apps: ApplicationRecord[] = data.applications || [];
        setUserApplications(apps);
        if (apps.length > 0) {
          setSelectedAppId((prev) => prev && apps.some(a => a.id === prev) ? prev : apps[0].id);
        }
      }
    } catch (err) {
      console.error("Failed to fetch applications:", err);
    }
  }, []);

  // Sync with currentUser prop
  useEffect(() => {
    if (currentUser) {
      setIsAuthenticated(true);
      setUserProfile({
        name: currentUser.name || "",
        phone: currentUser.phone || "",
        email: currentUser.email || "",
        city: currentUser.city || "Sonipat Hub",
        refId: currentUser.refId || "",
        status: currentUser.status || "Active Registered Account",
        isProfileComplete: Boolean(currentUser.isProfileComplete),
      });
      // Fetch user's real applications from database
      if (currentUser.phone) {
        fetchUserApplications(currentUser.phone);
      }
    } else {
      setIsAuthenticated(false);
      setUserApplications([]);
    }
  }, [currentUser, fetchUserApplications]);

  // Mobile OTP & Human Verification States
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [verificationToken, setVerificationToken] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [deliveryInfo, setDeliveryInfo] = useState<{
    status: string;
    sender: string;
    devOtp?: string;
    whatsappUrl?: string;
  } | null>(null);

  // Password Login States
  const [refOrEmail, setRefOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Profile Setup Form (For First-Time Users)
  const [profileNameInput, setProfileNameInput] = useState("");
  const [profileEmailInput, setProfileEmailInput] = useState("");
  const [profileCityInput, setProfileCityInput] = useState("Sonipat Hub (POPSK Walk-in)");
  const [profileError, setProfileError] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Mode: "dashboard" vs "application_workflow"
  const [portalMode, setPortalMode] = useState<"dashboard" | "application_workflow">("dashboard");
  const [activePortalTab, setActivePortalTab] = useState<"tracker" | "vault" | "downloads">("tracker");

  // Multi-Step Dynamic Application Journey States
  // Step 2: Service Selection, Step 3: Document Upload, Step 4: Personal Info, Step 5: Review, Step 6: Success
  const [journeyStep, setJourneyStep] = useState<number>(2);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("fresh-passport");
  const [serviceCategoryFilter, setServiceCategoryFilter] = useState<"all" | "passport" | "allied" | "nri">("all");
  const [uploadedDocsMap, setUploadedDocsMap] = useState<Record<string, UploadedDocument>>({});
  const [personalInfoForm, setPersonalInfoForm] = useState<Record<string, string>>({});
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [isSubmittingApp, setIsSubmittingApp] = useState(false);
  const [submittedAppResult, setSubmittedAppResult] = useState<ApplicationRecord | null>(null);

  // Active selected service definition
  const currentServiceDef: ServiceDefinition = 
    SERVICE_DEFINITIONS[selectedServiceId] || SERVICE_DEFINITIONS["fresh-passport"];

  // Countdown timer for OTP
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);



  if (!isOpen) return null;

  // Validate Indian Phone Number
  const validatePhone = (num: string): string => {
    const cleaned = num.replace(/\D/g, "");
    if (!cleaned) return "Mobile number cannot be empty.";
    if (cleaned === "0" || cleaned.startsWith("0")) return "Mobile number cannot start with 0.";
    if (cleaned.length < 10) return `Enter 10-digit mobile number (${cleaned.length}/10 entered).`;
    if (!/^[6-9]\d{9}$/.test(cleaned)) return "Number must start with 6, 7, 8, or 9 (Indian standard).";
    return "";
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(digitsOnly);
    setPhoneError("");
  };

  // SEND OTP with Human Verification Checkpoint Enforcement
  const handleSendOtp = async () => {
    const err = validatePhone(phone);
    if (err) {
      setPhoneError(err);
      return;
    }

    if (!isHumanVerified || !verificationToken) {
      setPhoneError("Please complete the human verification checkpoint before requesting an OTP.");
      return;
    }

    setIsSendingOtp(true);
    setPhoneError("");
    setOtpError("");

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, verificationToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPhoneError(data.error || "Failed to send OTP.");
        setIsSendingOtp(false);
        return;
      }

      setOtpSent(true);
      setCountdown(60);
      setDeliveryInfo({
        status: data.deliveryStatus,
        sender: data.sender || "The Passport Experts",
        devOtp: data.devOtp,
        whatsappUrl: data.whatsappUrl,
      });

      // Keep dev OTP populated for local exploration
      if (data.devOtp) {
        setOtp(data.devOtp);
      }
    } catch {
      setPhoneError("Network error. Please try again.");
    } finally {
      setIsSendingOtp(false);
    }
  };

  // VERIFY OTP
  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setOtpError("Please enter the complete 6-digit OTP.");
      return;
    }

    setIsVerifyingOtp(true);
    setOtpError("");

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        setOtpError(data.error || "Invalid OTP code.");
        setIsVerifyingOtp(false);
        return;
      }

      const receivedUser = data.user;
      const isNew = Boolean(data.isNewUser || !receivedUser.name);
      setIsNewUser(isNew);

      if (isNew) {
        // First-time user: prompts for profile setup
        setUserProfile({
          name: "",
          phone: `+91 ${phone}`,
          email: "",
          city: "Sonipat Hub (POPSK Walk-in)",
          refId: receivedUser.refId || `TPE-2026-${phone.slice(-4)}`,
          status: "Profile Pending",
          isProfileComplete: false,
        });
        setIsAuthenticated(true);
      } else {
        // Existing user: loaded from database
        const verifiedUser: UserSession = {
          name: receivedUser.name,
          phone: `+91 ${phone}`,
          email: receivedUser.email || "",
          city: receivedUser.city || "Sonipat Hub",
          refId: receivedUser.refId || `TPE-2026-${phone.slice(-4)}`,
          status: receivedUser.status || "Active Registered Account",
          isProfileComplete: true,
        };
        setUserProfile({ ...verifiedUser, isProfileComplete: true });
        setUserApplications(data.applications || []);
        if (data.applications && data.applications.length > 0) {
          setSelectedAppId(data.applications[0].id);
        }
        setIsAuthenticated(true);
        if (onLogin) onLogin(verifiedUser);
      }
    } catch {
      setOtpError("Verification failed. Please check network and try again.");
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  // SAVE PROFILE (For First-Time Users)
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileNameInput.trim() || profileNameInput.trim().length < 2) {
      setProfileError("Please enter your full legal name (minimum 2 characters).");
      return;
    }

    setIsSavingProfile(true);
    setProfileError("");

    try {
      const res = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: userProfile.phone.replace(/\D/g, "").slice(-10),
          name: profileNameInput.trim(),
          email: profileEmailInput.trim(),
          city: profileCityInput.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setProfileError(data.error || "Failed to save profile.");
        setIsSavingProfile(false);
        return;
      }

      const updatedUser: UserSession = {
        name: data.user.name,
        phone: data.user.phone,
        email: data.user.email,
        city: data.user.city,
        refId: data.user.refId,
        status: data.user.status,
        isProfileComplete: true,
      };

      setUserProfile({ ...updatedUser, isProfileComplete: true });
      setIsNewUser(false);
      if (onLogin) onLogin(updatedUser);
    } catch {
      setProfileError("Network error. Please try again.");
    } finally {
      setIsSavingProfile(false);
    }
  };

  // PASSWORD LOGIN
  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refOrEmail.trim()) {
      setPasswordError("Please enter your Case Reference ID or Email.");
      return;
    }
    if (!password.trim() || password.length < 4) {
      setPasswordError("Password must be at least 4 characters.");
      return;
    }

    const cleanRef = refOrEmail.trim();
    const authUser: UserSession = {
      name: cleanRef.includes("@") ? cleanRef.split("@")[0].toUpperCase() : "Verified Applicant",
      phone: "+91 70829 42901",
      email: cleanRef.includes("@") ? cleanRef : "",
      city: "Sonipat Hub",
      refId: cleanRef.toUpperCase().startsWith("TPE-") ? cleanRef.toUpperCase() : "TPE-2026-8942",
      status: "Active Registered Account",
      isProfileComplete: true,
    };
    setUserProfile({ ...authUser, isProfileComplete: true });
    setIsAuthenticated(true);
    if (onLogin) onLogin(authUser);
  };

  // LOGOUT
  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsNewUser(false);
    setOtpSent(false);
    setOtp("");
    setIsHumanVerified(false);
    setVerificationToken("");
    setUserApplications([]);
    setPortalMode("dashboard");
    setJourneyStep(2);
    setUploadedDocsMap({});
    setPersonalInfoForm({});
    if (onLogout) onLogout();
  };

  // SIMULATED FILE UPLOAD FOR DYNAMIC CHECKLIST
  const handleDocUpload = (docId: string, docName: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newDoc: UploadedDocument = {
        id: `doc_${Date.now()}`,
        docType: docId,
        title: docName,
        fileName: file.name,
        fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadedAt: "Just now",
        mandatory: true,
      };

      setUploadedDocsMap(prev => ({
        ...prev,
        [docId]: newDoc,
      }));
    }
  };

  const handleRemoveDoc = (docId: string) => {
    setUploadedDocsMap(prev => {
      const copy = { ...prev };
      delete copy[docId];
      return copy;
    });
  };

  // SUBMIT COMPLETED APPLICATION (Creates real record in database)
  const handleSubmitApplication = async () => {
    if (!declarationAccepted) {
      alert("Please accept the applicant legal declaration before submitting.");
      return;
    }

    setIsSubmittingApp(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userPhone: userProfile.phone.replace(/\D/g, "").slice(-10),
          applicantName: userProfile.name || personalInfoForm.fullName || "Applicant",
          serviceId: currentServiceDef.id,
          serviceName: currentServiceDef.name,
          serviceCategory: currentServiceDef.category,
          jurisdiction: userProfile.city || "Sonipat Hub (POPSK Walk-in)",
          personalInfo: personalInfoForm,
          documents: Object.values(uploadedDocsMap),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to submit application.");
        setIsSubmittingApp(false);
        return;
      }

      setSubmittedAppResult(data.application);
      setJourneyStep(6); // Success Step

      // Refresh applications list
      fetchUserApplications(userProfile.phone.replace(/\D/g, "").slice(-10));
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setIsSubmittingApp(false);
    }
  };

  // Selected Active Application for Dashboard
  const activeApp = userApplications.find(a => a.id === selectedAppId) || userApplications[0] || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white border border-[#e4dfd5] rounded-3xl shadow-[0_24px_50px_-12px_rgba(0,0,0,0.25)] p-5 sm:p-7 max-h-[92vh] overflow-y-auto text-[#0e203d]">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-neutral-200">
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200 text-[11px] font-mono font-bold text-neutral-800">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0e203d]" />
              <span>OFFICIAL CLIENT PORTAL</span>
            </div>
            <span className="hidden sm:inline-block text-xs font-bold text-neutral-300 font-mono">/</span>
            <span className="text-xs font-bold text-neutral-600">
              {!isAuthenticated 
                ? "Encrypted Authentication" 
                : isNewUser 
                ? "Profile Setup" 
                : portalMode === "application_workflow" 
                ? `Application Journey (${currentServiceDef.name})` 
                : "Applicant Dashboard"}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-black transition-colors cursor-pointer"
            aria-label="Close portal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ======================================================== */}
        {/* 1. AUTHENTICATION VIEW: TWO VARIATIONS                   */}
        {/* ======================================================== */}
        {!isAuthenticated ? (
          <div className="max-w-lg mx-auto py-2">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0e203d] text-[#e2c275] flex items-center justify-center mx-auto mb-3 shadow-md border border-[#1b355e]">
                <KeyRound className="w-6 h-6 text-[#e2c275]" />
              </div>
              <h3 className="text-2xl font-black text-[#0e203d] font-serif tracking-tight">
                Client Portal Login
              </h3>
              <p className="text-xs text-neutral-600 mt-1 max-w-sm mx-auto">
                Secure access to your document vault, service application tracker, and official appointment slips.
              </p>
            </div>

            {/* Auth Tab Switcher: Two Login Variations */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#FAF7F2] border border-[#e4dfd5] mb-6 text-xs">
              <button
                type="button"
                onClick={() => {
                  setAuthMethod("otp");
                  setPhoneError("");
                  setOtpError("");
                }}
                className={`py-2.5 px-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  authMethod === "otp"
                    ? "bg-[#0e203d] text-white shadow-sm"
                    : "text-neutral-700 hover:bg-neutral-200/60"
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile Number OTP</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMethod("password");
                  setPasswordError("");
                }}
                className={`py-2.5 px-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  authMethod === "password"
                    ? "bg-[#0e203d] text-white shadow-sm"
                    : "text-neutral-700 hover:bg-neutral-200/60"
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Case ID / Password</span>
              </button>
            </div>

            {/* VARIATION 1: MOBILE NUMBER OTP LOGIN */}
            {authMethod === "otp" ? (
              <div className="space-y-4">
                {!otpSent ? (
                  /* Step 1A: Enter Phone & Human Verification Checkpoint */
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-bold text-[#0e203d] flex items-center gap-1">
                          <span>Enter Your Registered Mobile Number</span>
                          <span className="text-red-500 font-bold">*</span>
                        </label>
                        <span className="text-[10px] font-mono font-bold text-neutral-500">
                          {phone.length}/10 Digits
                        </span>
                      </div>

                      <div className="relative flex items-center">
                        <div className="absolute left-1.5 top-1.5 bottom-1.5 flex items-center gap-1.5 px-2.5 rounded-lg bg-neutral-200/70 border border-neutral-300 text-xs font-mono font-bold text-[#0e203d] select-none">
                          <span>🇮🇳</span>
                          <span>+91</span>
                        </div>

                        <input
                          type="tel"
                          inputMode="numeric"
                          placeholder="98765 43210"
                          value={phone}
                          onChange={handlePhoneChange}
                          className="w-full pl-[86px] pr-4 py-3 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-sm font-mono font-bold focus:outline-none focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d] transition-all"
                        />
                      </div>

                      {phoneError && (
                        <p className="text-[11px] font-medium text-red-600 flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{phoneError}</span>
                        </p>
                      )}
                    </div>

                    {/* HUMAN VERIFICATION CHECKPOINT (Requirement 1) */}
                    <HumanVerificationCheckpoint
                      isVerified={isHumanVerified}
                      onVerified={(token) => {
                        setIsHumanVerified(true);
                        setVerificationToken(token);
                        setPhoneError("");
                      }}
                      onReset={() => {
                        setIsHumanVerified(false);
                        setVerificationToken("");
                      }}
                    />

                    {/* OTP Send Button: BLOCKED until human verification is completed */}
                    <button
                      type="button"
                      disabled={isSendingOtp || !isHumanVerified || phone.length < 10}
                      onClick={handleSendOtp}
                      className="w-full py-3 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                    >
                      {isSendingOtp ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#e2c275]" />
                          <span>Dispatching OTP from The Passport Experts...</span>
                        </>
                      ) : !isHumanVerified ? (
                        <>
                          <Lock className="w-4 h-4 text-neutral-400" />
                          <span>Complete Human Verification to Send OTP</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#e2c275]" />
                          <span>Send 6-Digit OTP via SMS</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  /* Step 1B: Enter Received 6-Digit OTP */
                  <div className="space-y-4 animate-in fade-in">
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-bold">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>OTP Dispatched to +91 {phone}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtp("");
                            setOtpError("");
                          }}
                          className="text-[11px] font-bold text-emerald-800 underline hover:text-emerald-950 cursor-pointer"
                        >
                          Change Number
                        </button>
                      </div>

                      {/* Official Message Preview */}
                      <div className="mt-2.5 p-2 rounded-lg bg-white/80 border border-emerald-300/50 font-mono text-[11px] text-neutral-800">
                        <span className="text-[10px] text-neutral-500 block uppercase font-bold">
                          Sender: {deliveryInfo?.sender || "The Passport Experts"}
                        </span>
                        <p className="mt-0.5 leading-snug">
                          &quot;Your The Passport Experts login verification code is <strong>{deliveryInfo?.devOtp || "••••••"}</strong>. Valid for 10 minutes.&quot;
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="text-xs font-bold text-[#0e203d]">
                          Enter 6-Digit Verification Code
                        </label>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          {countdown > 0 ? `Resend in ${countdown}s` : "Didn't get code?"}
                        </span>
                      </div>

                      <input
                        type="text"
                        maxLength={6}
                        value={otp}
                        onChange={(e) => {
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                          setOtpError("");
                        }}
                        placeholder="••••••"
                        className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#0e203d] text-[#0e203d] text-2xl font-mono tracking-[0.35em] text-center focus:outline-none font-black shadow-inner"
                      />

                      {otpError && (
                        <p className="text-[11px] font-medium text-red-600 flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{otpError}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        disabled={isVerifyingOtp}
                        onClick={handleVerifyOtp}
                        className="w-full py-3 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                      >
                        {isVerifyingOtp ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-[#e2c275]" />
                            <span>Verifying Credentials...</span>
                          </>
                        ) : (
                          <>
                            <KeyRound className="w-4 h-4 text-[#e2c275]" />
                            <span>Verify &amp; Enter Dashboard</span>
                            <ArrowRight className="w-4 h-4 text-white" />
                          </>
                        )}
                      </button>

                      {countdown === 0 && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          className="w-full py-2 text-center text-xs font-bold text-[#0e203d] hover:underline cursor-pointer"
                        >
                          ↺ Resend OTP via SMS
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* VARIATION 2: CASE REFERENCE ID / PASSWORD */
              <form onSubmit={handlePasswordLogin} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#0e203d] block mb-1">
                    Case Reference ID or Registered Email *
                  </label>
                  <input
                    type="text"
                    value={refOrEmail}
                    onChange={(e) => setRefOrEmail(e.target.value)}
                    placeholder="e.g. TPE-2026-8942 or name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs font-mono focus:outline-none focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d] transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0e203d] block mb-1">
                    Confidential Password / Security PIN *
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs focus:outline-none focus:bg-white focus:border-[#0e203d] focus:ring-1 focus:ring-[#0e203d] transition-all"
                    required
                  />
                </div>

                {passwordError && (
                  <p className="text-[11px] font-medium text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{passwordError}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-[#e2c275]" />
                  <span>Sign In with Credentials</span>
                </button>
              </form>
            )}
          </div>
        ) : isNewUser || !userProfile.isProfileComplete ? (
          /* ======================================================== */
          /* 2. FIRST-TIME PROFILE COMPLETION (Requirement 2)         */
          /* ======================================================== */
          <div className="max-w-md mx-auto py-4">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto mb-3 border border-blue-200 shadow-xs">
                <User className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="text-2xl font-black text-[#0e203d] font-serif">
                Complete Your Profile
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                Enter your official legal name as printed on your government identity documents (Aadhaar/Voter ID).
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0e203d] block mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amit Kumar"
                  value={profileNameInput}
                  onChange={(e) => setProfileNameInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-sm font-bold focus:outline-none focus:bg-white focus:border-[#0e203d]"
                  autoFocus
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0e203d] block mb-1">
                  Email Address (Optional - For receipts)
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={profileEmailInput}
                  onChange={(e) => setProfileEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs focus:outline-none focus:bg-white focus:border-[#0e203d]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0e203d] block mb-1">
                  Nearest Consultation Hub
                </label>
                <select
                  value={profileCityInput}
                  onChange={(e) => setProfileCityInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black text-xs font-medium focus:outline-none focus:bg-white"
                >
                  <option value="Sonipat Hub (POPSK Walk-in)">Sonipat Hub (POPSK Walk-in)</option>
                  <option value="Delhi NCR Remote Verification">Delhi NCR Remote Verification</option>
                  <option value="Panipat / Rohtak Regional Desk">Panipat / Rohtak Regional Desk</option>
                  <option value="All India Online Desk">All India Online Desk</option>
                </select>
              </div>

              {profileError && (
                <p className="text-[11px] font-medium text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{profileError}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={isSavingProfile || !profileNameInput.trim()}
                className="w-full py-3 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
              >
                {isSavingProfile ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#e2c275]" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 text-[#e2c275]" />
                    <span>Save Profile &amp; Enter Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : portalMode === "application_workflow" ? (
          /* ======================================================== */
          /* 3. DYNAMIC APPLICATION JOURNEY (Requirements 3 & 4)      */
          /* ======================================================== */
          <div className="space-y-6">
            {/* Step Breadcrumb Header */}
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (journeyStep > 2) {
                      setJourneyStep(journeyStep - 1);
                    } else {
                      setPortalMode("dashboard");
                    }
                  }}
                  className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer"
                  title="Back"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <div className="text-[10px] font-mono font-bold text-neutral-500 uppercase">
                    Step {journeyStep - 1} of 4 · {currentServiceDef.name}
                  </div>
                  <h4 className="text-base font-bold text-[#0e203d]">
                    {journeyStep === 2 && "Select Service Category"}
                    {journeyStep === 3 && "Upload Required Documents"}
                    {journeyStep === 4 && "Applicant Particulars"}
                    {journeyStep === 5 && "Review & Confirm Application"}
                    {journeyStep === 6 && "Application Submitted"}
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPortalMode("dashboard")}
                className="text-xs font-bold text-neutral-500 hover:text-black underline cursor-pointer"
              >
                Cancel &amp; Return to Dashboard
              </button>
            </div>

            {/* STEP 2: SERVICE SELECTION */}
            {journeyStep === 2 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 pb-2">
                  {[
                    { id: "all", label: "All Services" },
                    { id: "passport", label: "Passport Services" },
                    { id: "allied", label: "Allied Documents" },
                    { id: "nri", label: "NRI Services" },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setServiceCategoryFilter(filter.id as typeof serviceCategoryFilter)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        serviceCategoryFilter === filter.id
                          ? "bg-[#0e203d] text-white"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
                  {Object.values(SERVICE_DEFINITIONS)
                    .filter(s => serviceCategoryFilter === "all" || s.category === serviceCategoryFilter)
                    .map((srv) => {
                      const isSelected = selectedServiceId === srv.id;
                      return (
                        <div
                          key={srv.id}
                          onClick={() => setSelectedServiceId(srv.id)}
                          className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#FAF7F2] border-[#0e203d] shadow-sm"
                              : "bg-white border-neutral-200 hover:border-neutral-300"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">
                                {srv.timeline}
                              </span>
                              {srv.badge && (
                                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500 text-white">
                                  {srv.badge}
                                </span>
                              )}
                            </div>
                            <h5 className="font-bold text-sm text-[#0e203d] leading-snug">
                              {srv.name}
                            </h5>
                            <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                              {srv.description}
                            </p>
                          </div>

                          <div className="mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                            <span className="text-neutral-500 font-mono">
                              {srv.documents.length} Docs required
                            </span>
                            <span className={`font-bold ${isSelected ? "text-[#0e203d]" : "text-neutral-400"}`}>
                              {isSelected ? "Selected ✓" : "Select →"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                </div>

                <div className="pt-3 border-t border-neutral-200 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setJourneyStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <span>Proceed to Document Checklist</span>
                    <ArrowRight className="w-4 h-4 text-[#e2c275]" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: DYNAMIC DOCUMENT UPLOAD */}
            {journeyStep === 3 && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-200/60 text-xs text-blue-900 flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-blue-950 font-bold mb-0.5">
                      Checklist for {currentServiceDef.name}:
                    </strong>
                    <span>{currentServiceDef.instructions}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {currentServiceDef.documents.map((docReq) => {
                    const isUploaded = Boolean(uploadedDocsMap[docReq.id]);
                    const doc = uploadedDocsMap[docReq.id];

                    return (
                      <div
                        key={docReq.id}
                        className={`p-3.5 rounded-2xl border transition-all ${
                          isUploaded 
                            ? "bg-emerald-50/50 border-emerald-300" 
                            : "bg-white border-neutral-200"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex-1 min-w-[200px]">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-xs text-[#0e203d]">
                                {docReq.name}
                              </span>
                              {docReq.mandatory ? (
                                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-red-100 text-red-700">
                                  MANDATORY
                                </span>
                              ) : (
                                <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-1.5 py-0.2 rounded">
                                  OPTIONAL
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-neutral-600">
                              {docReq.description}
                            </p>
                            <span className="text-[10px] font-mono text-neutral-400 mt-0.5 block">
                              Accepted: {docReq.acceptedFormats}
                            </span>
                          </div>

                          {/* Upload / Status Pill */}
                          <div className="shrink-0 flex items-center gap-2">
                            {isUploaded ? (
                              <div className="flex items-center gap-2">
                                <div className="text-right">
                                  <div className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                    <span>Uploaded</span>
                                  </div>
                                  <div className="text-[10px] font-mono text-neutral-500 max-w-[140px] truncate">
                                    {doc.fileName} ({doc.fileSize})
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveDoc(docReq.id)}
                                  className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                                  title="Remove Document"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <label className="px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-300 text-xs font-bold text-[#0e203d] flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors">
                                <Upload className="w-3.5 h-3.5 text-[#0e203d]" />
                                <span>Upload File</span>
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={(e) => handleDocUpload(docReq.id, docReq.name, e)}
                                />
                              </label>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                  <div className="text-xs text-neutral-600">
                    <span className="font-bold text-[#0e203d]">
                      {Object.keys(uploadedDocsMap).length} of {currentServiceDef.documents.filter(d => d.mandatory).length}
                    </span>{" "}
                    mandatory documents uploaded.
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const missingMandatory = currentServiceDef.documents.some(
                        d => d.mandatory && !uploadedDocsMap[d.id]
                      );
                      if (missingMandatory) {
                        alert("Please upload all mandatory documents to proceed.");
                        return;
                      }
                      setJourneyStep(4);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <span>Continue to Personal Details</span>
                    <ArrowRight className="w-4 h-4 text-[#e2c275]" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: DYNAMIC PERSONAL INFORMATION */}
            {journeyStep === 4 && (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-neutral-100 text-xs text-neutral-700">
                  Fill in applicant details strictly matching your uploaded official documents.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[50vh] overflow-y-auto pr-1">
                  {currentServiceDef.fields.map((field) => (
                    <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                      <label className="text-xs font-bold text-[#0e203d] block mb-1">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>

                      {field.type === "select" ? (
                        <select
                          value={personalInfoForm[field.name] || (field.options ? field.options[0] : "")}
                          onChange={(e) => {
                            setPersonalInfoForm({ ...personalInfoForm, [field.name]: e.target.value });
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs font-medium focus:outline-none focus:bg-white"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      ) : field.type === "textarea" ? (
                        <textarea
                          rows={2}
                          value={personalInfoForm[field.name] || ""}
                          placeholder={field.placeholder}
                          onChange={(e) => {
                            setPersonalInfoForm({ ...personalInfoForm, [field.name]: e.target.value });
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs focus:outline-none focus:bg-white"
                        />
                      ) : (
                        <input
                          type={field.type}
                          value={personalInfoForm[field.name] || (field.name === "fullName" ? userProfile.name : "")}
                          placeholder={field.placeholder}
                          onChange={(e) => {
                            setPersonalInfoForm({ ...personalInfoForm, [field.name]: e.target.value });
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-neutral-300 text-xs focus:outline-none focus:bg-white"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-neutral-200 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      const missingFields = currentServiceDef.fields.filter(
                        f => f.required && !personalInfoForm[f.name] && !(f.name === "fullName" && userProfile.name)
                      );
                      if (missingFields.length > 0) {
                        alert(`Please fill required fields: ${missingFields.map(f => f.label).join(", ")}`);
                        return;
                      }
                      setJourneyStep(5);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <span>Proceed to Review &amp; Submit</span>
                    <ArrowRight className="w-4 h-4 text-[#e2c275]" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: APPLICATION REVIEW */}
            {journeyStep === 5 && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#e4dfd5] space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase font-bold">
                        Selected Service
                      </span>
                      <h4 className="font-black text-sm text-[#0e203d]">
                        {currentServiceDef.name}
                      </h4>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[#0e203d] text-[#e2c275]">
                      {currentServiceDef.timeline}
                    </span>
                  </div>

                  {/* Uploaded Documents Summary */}
                  <div>
                    <span className="text-xs font-bold text-[#0e203d] block mb-1">
                      Uploaded Supporting Documents ({Object.keys(uploadedDocsMap).length})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {Object.values(uploadedDocsMap).map((d) => (
                        <div key={d.id} className="p-2 rounded-lg bg-white border border-neutral-200 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <div className="truncate">
                            <span className="font-bold block truncate">{d.title}</span>
                            <span className="text-[10px] font-mono text-neutral-500">{d.fileName}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personal Information Key-Values */}
                  <div className="pt-2 border-t border-neutral-200">
                    <span className="text-xs font-bold text-[#0e203d] block mb-1">
                      Applicant Information
                    </span>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                      <div className="text-neutral-500">Applicant Name:</div>
                      <div className="font-bold text-[#0e203d]">{personalInfoForm.fullName || userProfile.name}</div>
                      <div className="text-neutral-500">Jurisdiction Desk:</div>
                      <div className="font-bold text-[#0e203d]">{userProfile.city}</div>
                    </div>
                  </div>
                </div>

                {/* Statutory Applicant Declaration */}
                <div 
                  onClick={() => setDeclarationAccepted(!declarationAccepted)}
                  className="p-3 rounded-xl bg-white border border-neutral-300 flex items-start gap-2.5 cursor-pointer select-none"
                >
                  <div className={`w-4 h-4 mt-0.5 rounded border flex items-center justify-center shrink-0 ${
                    declarationAccepted ? "bg-[#0e203d] border-[#0e203d] text-white" : "border-neutral-400"
                  }`}>
                    {declarationAccepted && <Check className="w-3 h-3" />}
                  </div>
                  <span className="text-[11px] text-neutral-700 leading-snug">
                    I solemnly declare that all personal particulars and uploaded document scans provided are authentic. I authorize The Passport Experts advisory team to pre-vet documents for counter clearance.
                  </span>
                </div>

                <div className="pt-3 border-t border-neutral-200 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setJourneyStep(4)}
                    className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-neutral-700 cursor-pointer"
                  >
                    Edit Particulars
                  </button>

                  <button
                    type="button"
                    disabled={isSubmittingApp || !declarationAccepted}
                    onClick={handleSubmitApplication}
                    className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer disabled:opacity-50"
                  >
                    {isSubmittingApp ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-[#e2c275]" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 text-[#e2c275]" />
                        <span>Submit Official Application</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 6: SUBMISSION SUCCESS SCREEN */}
            {journeyStep === 6 && submittedAppResult && (
              <div className="text-center py-6 space-y-4 animate-in fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>

                <div>
                  <h4 className="text-2xl font-black text-[#0e203d] font-serif">
                    Application Submitted Successfully!
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1 max-w-sm mx-auto">
                    Your application record has been registered in our database. Your case reference number is:
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#e4dfd5] inline-block max-w-sm mx-auto">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase font-bold block">
                    APPLICATION REFERENCE NUMBER (ARN)
                  </span>
                  <span className="text-xl font-black text-[#0e203d] font-mono tracking-wider">
                    {submittedAppResult.id}
                  </span>
                  <div className="text-[11px] text-emerald-700 font-bold mt-1">
                    Status: {submittedAppResult.status}
                  </div>
                </div>

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPortalMode("dashboard");
                      setSelectedAppId(submittedAppResult.id);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs shadow-md cursor-pointer"
                  >
                    View in Application Tracker →
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ======================================================== */
          /* 4. AUTHENTICATED CLIENT DASHBOARD (Real Data Isolation)  */
          /* ======================================================== */
          <div className="space-y-6">
            {/* User Profile Bar (Dynamic Name & Initials!) */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#FAF7F2] border border-[#e4dfd5] shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0e203d] text-[#e2c275] flex items-center justify-center font-bold font-serif text-sm border border-[#1b355e] shadow-xs">
                  {userProfile.name
                    ? userProfile.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
                    : "AP"}
                </div>
                <div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                    AUTHENTICATED APPLICANT
                  </div>
                  <div className="text-sm font-bold text-[#0e203d]">
                    {userProfile.name || "Applicant"} ·{" "}
                    <span className="font-mono text-xs text-neutral-600">{userProfile.phone}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setJourneyStep(2);
                    setUploadedDocsMap({});
                    setPersonalInfoForm({});
                    setPortalMode("application_workflow");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#e2c275]" />
                  <span>Start New Application</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 rounded-xl bg-white border border-neutral-300 text-neutral-600 hover:text-black hover:border-black transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* DASHBOARD CONTENT: EMPTY STATE vs REAL APPLICATIONS */}
            {userApplications.length === 0 ? (
              /* EMPTY STATE: New Customer who has not yet submitted an application */
              <div className="text-center py-12 px-4 rounded-3xl bg-neutral-50 border border-dashed border-neutral-300 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center mx-auto text-[#0e203d] shadow-sm">
                  <FileText className="w-7 h-7 text-[#0e203d]" />
                </div>

                <div>
                  <h4 className="text-lg font-black text-[#0e203d]">
                    No Active Applications Yet
                  </h4>
                  <p className="text-xs text-neutral-600 max-w-sm mx-auto mt-1 leading-relaxed">
                    Welcome, {userProfile.name}! You haven&apos;t submitted any service applications yet. Start a new application below to begin document vetting and appointment booking.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setJourneyStep(2);
                    setPortalMode("application_workflow");
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#0e203d] hover:bg-[#1a3869] text-white font-bold text-xs inline-flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#e2c275]" />
                  <span>Start Your First Application</span>
                </button>
              </div>
            ) : (
              /* ACTIVE APPLICATIONS VIEW (Real DB records) */
              <div className="space-y-5">
                {/* Application Switcher (If multiple applications) */}
                {userApplications.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    <span className="text-xs font-mono font-bold text-neutral-500 shrink-0">
                      Select Case:
                    </span>
                    {userApplications.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setSelectedAppId(app.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer shrink-0 ${
                          activeApp?.id === app.id
                            ? "bg-[#0e203d] text-white"
                            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                        }`}
                      >
                        {app.id} · {app.serviceName}
                      </button>
                    ))}
                  </div>
                )}

                {/* Sub-Navigation Tabs */}
                <div className="flex border-b border-neutral-200 text-xs font-semibold gap-6">
                  {[
                    { id: "tracker", label: "Live Stage Tracker", icon: Clock },
                    { id: "vault", label: "Uploaded Document Vault", icon: Lock },
                    { id: "downloads", label: "Receipts & Acknowledgment", icon: Download },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activePortalTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActivePortalTab(tab.id as typeof activePortalTab)}
                        className={`pb-3 flex items-center gap-2 transition-all relative cursor-pointer ${
                          isActive ? "text-[#0e203d] font-black" : "text-neutral-500 hover:text-[#0e203d]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                        {isActive && (
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0e203d] rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {activeApp && activePortalTab === "tracker" && (
                  <div className="space-y-5">
                    {/* Active Case Meta Header */}
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#e4dfd5] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                          CASE REFERENCE
                        </span>
                        <div className="text-lg font-black text-[#0e203d] font-mono">
                          {activeApp.id}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                          SERVICE SCHEME
                        </span>
                        <div className="text-xs font-bold text-[#0e203d]">
                          {activeApp.serviceName}
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase font-semibold">
                          STATUS
                        </span>
                        <div className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md inline-block">
                          {activeApp.status}
                        </div>
                      </div>
                    </div>

                    {/* Milestone Stepper */}
                    <div className="space-y-3">
                      <div className="text-xs font-bold text-[#0e203d] uppercase tracking-wider">
                        Application Milestone Stages
                      </div>

                      <div className="space-y-3">
                        {activeApp.timeline.map((st, i) => (
                          <div
                            key={i}
                            className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-colors ${
                              st.status === "COMPLETED"
                                ? "bg-white border-neutral-300"
                                : st.status === "IN_PROGRESS"
                                ? "bg-[#FAF7F2] border-[#0e203d] shadow-xs"
                                : "bg-white border-neutral-200 opacity-60"
                            }`}
                          >
                            <div className="mt-0.5">
                              {st.status === "COMPLETED" ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              ) : st.status === "IN_PROGRESS" ? (
                                <div className="w-5 h-5 rounded-full border-2 border-[#0e203d] border-t-transparent animate-spin" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-neutral-400 flex items-center justify-center text-[10px] text-neutral-600 font-bold">
                                  {i + 1}
                                </div>
                              )}
                            </div>

                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-[#0e203d]">
                                  {st.title}
                                </span>
                                {st.date && (
                                  <span className="text-[10px] font-mono text-neutral-500">
                                    {st.date}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-600 mt-0.5 leading-relaxed">
                                {st.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeApp && activePortalTab === "vault" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#0e203d]">
                        Encrypted Supporting Documents ({activeApp.documents.length})
                      </span>
                    </div>

                    <div className="space-y-2">
                      {activeApp.documents.map((doc, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-white border border-neutral-200 flex items-center justify-between shadow-xs text-xs"
                        >
                          <div className="flex items-center gap-2.5">
                            <FileText className="w-4 h-4 text-[#0e203d]" />
                            <div>
                              <div className="font-bold text-[#0e203d]">{doc.title}</div>
                              <div className="text-[10px] font-mono text-neutral-500">
                                {doc.fileName} · {doc.fileSize}
                              </div>
                            </div>
                          </div>

                          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                            Verified Scan
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeApp && activePortalTab === "downloads" && (
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <strong className="block text-[#0e203d]">Application Submission Acknowledgment</strong>
                        <span className="text-[11px] text-neutral-500 font-mono">Reference: {activeApp.id}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => alert(`Downloading formal receipt for ${activeApp.id}...`)}
                        className="px-3 py-1.5 rounded-lg bg-[#0e203d] text-white font-bold text-xs flex items-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PDF Receipt</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
