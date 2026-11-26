"use client";

import React, { useState, useEffect, useRef } from "react";
import { ShieldCheck, Check, AlertCircle, RefreshCw, Lock } from "lucide-react";

interface HumanVerificationCheckpointProps {
  onVerified: (token: string) => void;
  onReset?: () => void;
  isVerified: boolean;
}

// Cloudflare Turnstile official testing sitekey (3x00000000000000000000FF = Interactive Challenge Checkbox)
const CLOUDFLARE_SITEKEY = 
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "3x00000000000000000000FF";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        params: {
          sitekey: string;
          callback: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact";
        }
      ) => string;
      reset: (widgetId: string) => void;
    };
    onTurnstileLoaded?: () => void;
  }
}

export default function HumanVerificationCheckpoint({
  onVerified,
  onReset,
  isVerified,
}: HumanVerificationCheckpointProps) {
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const [turnstileError, setTurnstileError] = useState(false);
  const [interactiveChallengeOpen, setInteractiveChallengeOpen] = useState(false);
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [challengeQuestion, setChallengeQuestion] = useState({ q: "What is 7 + 5?", a: "12" });
  const [challengeError, setChallengeError] = useState("");
  const [isChecking, setIsChecking] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  // Load Cloudflare Turnstile script dynamically
  useEffect(() => {
    // If Turnstile script already on page
    if (window.turnstile) {
      setTurnstileLoaded(true);
      return;
    }

    const scriptId = "cloudflare-turnstile-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setTurnstileLoaded(true);
      };
      script.onerror = () => {
        setTurnstileError(true);
      };
      document.head.appendChild(script);
    } else {
      script.addEventListener("load", () => setTurnstileLoaded(true));
      script.addEventListener("error", () => setTurnstileError(true));
    }
  }, []);

  // Render Turnstile widget when script is loaded
  useEffect(() => {
    if (!turnstileLoaded || !window.turnstile || !containerRef.current || isVerified) return;

    try {
      if (widgetIdRef.current) {
        window.turnstile.reset(widgetIdRef.current);
        return;
      }

      const id = window.turnstile.render(containerRef.current, {
        sitekey: CLOUDFLARE_SITEKEY,
        theme: "light",
        callback: (token: string) => {
          onVerified(token);
        },
        "error-callback": () => {
          setTurnstileError(true);
        },
        "expired-callback": () => {
          if (onReset) onReset();
        },
      });
      widgetIdRef.current = id;
    } catch {
      setTurnstileError(true);
    }
  }, [turnstileLoaded, isVerified, onVerified, onReset]);

  // Generate interactive fallback challenge if Turnstile script is blocked / offline
  const generateNewChallenge = () => {
    const num1 = Math.floor(Math.random() * 8) + 3;
    const num2 = Math.floor(Math.random() * 8) + 2;
    setChallengeQuestion({
      q: `Security Check: What is ${num1} + ${num2}?`,
      a: (num1 + num2).toString(),
    });
    setChallengeAnswer("");
    setChallengeError("");
  };

  const handleVerifyFallback = (e: React.FormEvent) => {
    e.preventDefault();
    setIsChecking(true);
    setChallengeError("");

    setTimeout(() => {
      if (challengeAnswer.trim() === challengeQuestion.a) {
        const localToken = `human_verified_token_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        onVerified(localToken);
        setInteractiveChallengeOpen(false);
      } else {
        setChallengeError("Incorrect answer. Please try again.");
        generateNewChallenge();
      }
      setIsChecking(false);
    }, 400);
  };

  return (
    <div className="rounded-xl border border-neutral-300 bg-[#FAF7F2] p-3 text-xs transition-all">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5 font-bold text-[#0e203d]">
          <ShieldCheck className="w-4 h-4 text-[#0e203d]" />
          <span>Human Verification Checkpoint</span>
        </div>
        <span className="text-[10px] font-mono text-neutral-500 font-semibold uppercase">
          Bot Protection
        </span>
      </div>

      {/* When Verified */}
      {isVerified ? (
        <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2 font-bold text-xs">
            <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <span>Human Verification Passed</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded font-bold">
            Cloudflare Turnstile Verified
          </span>
        </div>
      ) : (
        /* When Unverified */
        <div className="space-y-2">
          {/* Turnstile Container (renders Cloudflare widget with interactive checkbox) */}
          {!turnstileError ? (
            <div className="min-h-[70px] flex flex-col justify-center items-start">
              <div ref={containerRef} className="cf-turnstile-wrapper w-full min-h-[65px] flex items-center justify-start" />
              <p className="text-[10px] text-neutral-500 mt-1 flex items-center gap-1">
                <Lock className="w-3 h-3 text-neutral-400" />
                <span>Protected by Cloudflare Turnstile bot detection.</span>
              </p>
            </div>
          ) : (
            /* Fallback Bot Verification (if Cloudflare CDN is blocked/offline) */
            <div className="space-y-2">
              {!interactiveChallengeOpen ? (
                <div 
                  onClick={() => {
                    generateNewChallenge();
                    setInteractiveChallengeOpen(true);
                  }}
                  className="p-3 rounded-lg bg-white border border-neutral-300 hover:border-[#0e203d] flex items-center justify-between cursor-pointer transition-all shadow-xs group"
                >
                  <div className="flex items-center gap-2.5">
                    {/* Initially Unchecked Checkbox */}
                    <div className="w-5 h-5 rounded-md border-2 border-neutral-400 group-hover:border-[#0e203d] flex items-center justify-center bg-white transition-colors">
                      {/* Blank when unchecked */}
                    </div>
                    <span className="font-semibold text-neutral-800 text-xs">
                      I am not a robot (Click to verify)
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded font-bold">
                    SECURITY CHECK
                  </span>
                </div>
              ) : (
                <form onSubmit={handleVerifyFallback} className="p-3 rounded-lg bg-white border border-neutral-300 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#0e203d]">
                    <span>{challengeQuestion.q}</span>
                    <button
                      type="button"
                      onClick={generateNewChallenge}
                      className="text-neutral-500 hover:text-black"
                      title="New Question"
                    >
                      <RefreshCw className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={challengeAnswer}
                      onChange={(e) => setChallengeAnswer(e.target.value)}
                      placeholder="Your answer"
                      className="px-2.5 py-1.5 rounded-lg border border-neutral-300 text-xs font-mono w-28 focus:outline-none focus:border-[#0e203d]"
                      autoFocus
                    />
                    <button
                      type="submit"
                      disabled={!challengeAnswer.trim() || isChecking}
                      className="px-3 py-1.5 rounded-lg bg-[#0e203d] text-white font-bold text-xs disabled:opacity-50 hover:bg-[#1a3869] transition-colors"
                    >
                      {isChecking ? "Checking..." : "Verify"}
                    </button>
                  </div>

                  {challengeError && (
                    <p className="text-[10px] text-red-600 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3 h-3" />
                      <span>{challengeError}</span>
                    </p>
                  )}
                </form>
              )}
            </div>
          )}

          <p className="text-[10px] text-neutral-500 flex items-center gap-1 leading-snug">
            <AlertCircle className="w-3 h-3 text-neutral-400 shrink-0" />
            <span>Verification must be completed before an OTP can be generated or sent.</span>
          </p>
        </div>
      )}
    </div>
  );
}
