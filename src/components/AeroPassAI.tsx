"use client";

import React, { useState } from "react";
import { Sparkles, X, Send, Bot, User, ArrowRight } from "lucide-react";

interface AeroPassAIProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWizard: (service?: string) => void;
}

interface Message {
  sender: "ai" | "user";
  text: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const KNOWLEDGE_RESPONSES: Record<string, { answer: string; actionText?: string; actionType?: string }> = {
  tatkaal: {
    answer: "Under Ministry of External Affairs regulations, Tatkaal grants fast-track 1–3 day passport dispatch without prior police verification. You must hold at least 3 of the 13 approved documents (such as Aadhaar, Voter ID, PAN, or Bank Passbook) and have no major name change or criminal proceedings.",
    actionText: "Open 3-of-13 Document Checker",
    actionType: "tatkaal_checker",
  },
  mismatch: {
    answer: "A spelling discrepancy between your 10th marksheet and Aadhaar card is the #1 cause of rejection at the Passport Seva Kendra! If it's a minor spelling variation, an Annexure E affidavit suffices. For major differences, a State/Central Gazette Notification with two newspaper publications is legally required before PSK appointment booking. We handle the entire Gazette drafting process for you.",
    actionText: "Book Name Change & Gazette Consultation",
    actionType: "wizard_gazette",
  },
  minor: {
    answer: "For child applicants under 18: Both parents' original passports and Annexure D (mutual consent affidavit) are required. If one parent lives abroad, Annexure D must be attested by the Indian Embassy/Consulate overseas. If consent cannot be obtained, Annexure C is filed.",
    actionText: "Apply for Minor Passport",
    actionType: "wizard_minor",
  },
  location: {
    answer: "Our headquarters is located at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001. We are strategically situated right next to the Post Office Passport Seva Kendra (POPSK) Sonipat for on-the-spot physical document vetting and appointment escorting.",
    actionText: "View Office Hub on Map",
    actionType: "scroll_location",
  },
  renewal: {
    answer: "You can renew your passport up to 1 year before its expiry date, or immediately if pages are exhausted or the booklet is soiled. Your old passport number will be cancelled and linked to your fresh booklet. Renewal government fee (G.S.R. 516(E) w.e.f. 1 July 2026) is ₹2,500 (36 pages Normal) or ₹5,000 (Tatkaal).",
    actionText: "Start Passport Renewal",
    actionType: "wizard_renewal",
  },
};

export default function AeroPassAI({ isOpen, onClose, onOpenWizard }: AeroPassAIProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Namaste! I am Passport Exp. AI, your intelligent passport & document concierge. How can I assist with your application today?",
    },
  ]);
  const [inputText, setInputText] = useState("");

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputText).trim().toLowerCase();
    if (!query) return;

    const userMsg: Message = { sender: "user", text: textToSend || inputText };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    // AI Response matching logic
    setTimeout(() => {
      let matchedKey = "";
      if (query.includes("tatkaal") || query.includes("urgent") || query.includes("fast") || query.includes("rush")) {
        matchedKey = "tatkaal";
      } else if (query.includes("mismatch") || query.includes("spelling") || query.includes("name change") || query.includes("gazette")) {
        matchedKey = "mismatch";
      } else if (query.includes("minor") || query.includes("child") || query.includes("kid") || query.includes("parent")) {
        matchedKey = "minor";
      } else if (query.includes("location") || query.includes("address") || query.includes("sonipat") || query.includes("office") || query.includes("where")) {
        matchedKey = "location";
      } else if (query.includes("renew") || query.includes("expire") || query.includes("pages")) {
        matchedKey = "renewal";
      }

      if (matchedKey && KNOWLEDGE_RESPONSES[matchedKey]) {
        const item = KNOWLEDGE_RESPONSES[matchedKey];
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: item.answer,
            action: item.actionText
              ? {
                  label: item.actionText,
                  onClick: () => {
                    onClose();
                    if (item.actionType === "wizard_minor") onOpenWizard("Minor Passport");
                    else if (item.actionType === "wizard_gazette") onOpenWizard("Gazette Notification");
                    else if (item.actionType === "wizard_renewal") onOpenWizard("Passport Renewal");
                    else onOpenWizard();
                  },
                }
              : undefined,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: "Under official MEA guidelines, every document must align with zero discrepancy. Would you like to schedule an instant document review with our senior documentation officer in Sonipat?",
            action: {
              label: "Talk to Expert on WhatsApp",
              onClick: () => {
                window.open("https://wa.me/917082942901?text=Hello%20Passport%20Exp.%20Team%2C%20I%20have%20a%20specific%20passport%20query.", "_blank");
              },
            },
          },
        ]);
      }
    }, 500);
  };

  return (
    <div className="fixed inset-x-2.5 bottom-2.5 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[420px] max-h-[88vh] h-[540px] z-50 bg-white border border-neutral-300 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 text-black">
      {/* Header */}
      <div className="p-3.5 sm:p-4 bg-[#FAF7F2] border-b border-neutral-200 flex items-center justify-between">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="relative w-8 h-8 rounded-full bg-black flex items-center justify-center text-white shadow-md shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs text-black">Passport Exp. AI</span>
              <span className="px-1.5 py-0.5 rounded bg-black text-white text-[9px] font-mono font-bold tracking-wider">
                CONCIERGE
              </span>
            </div>
            <p className="text-[10px] text-neutral-500 font-mono">MEA Compliance Knowledge Engine</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-neutral-500 hover:text-black hover:bg-neutral-200 transition-colors cursor-pointer"
          aria-label="Close AI Chat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs bg-white">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                m.sender === "user"
                  ? "bg-black text-white"
                  : "bg-neutral-100 border border-neutral-300 text-black"
              }`}
            >
              {m.sender === "user" ? <User className="w-3.5 h-3.5 text-white" /> : <Bot className="w-3.5 h-3.5 text-black" />}
            </div>

            <div
              className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                m.sender === "user"
                  ? "bg-black text-white rounded-tr-none shadow-sm"
                  : "bg-[#FAF7F2] border border-neutral-200 text-black rounded-tl-none shadow-sm"
              }`}
            >
              <p>{m.text}</p>
              {m.action && (
                <button
                  onClick={m.action.onClick}
                  className="mt-2.5 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-black text-white hover:bg-neutral-800 text-[11px] font-bold tracking-wide transition-colors shadow-sm"
                >
                  <span>{m.action.label}</span>
                  <ArrowRight className="w-3 h-3 text-white" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div className="p-2.5 bg-[#FAF7F2] border-t border-neutral-200 flex gap-1.5 overflow-x-auto text-[10px] font-medium no-scrollbar">
        <button
          onClick={() => handleSend("Tell me about Tatkaal eligibility rules")}
          className="px-2.5 py-1 rounded-full bg-white border border-neutral-300 text-black hover:border-black whitespace-nowrap transition-colors font-semibold"
        >
          ⚡ Tatkaal Rules
        </button>
        <button
          onClick={() => handleSend("My surname differs on Aadhaar vs marksheet")}
          className="px-2.5 py-1 rounded-full bg-white border border-neutral-300 text-black hover:border-black whitespace-nowrap transition-colors font-semibold"
        >
          📝 Name Mismatch
        </button>
        <button
          onClick={() => handleSend("What is needed for a Minor passport?")}
          className="px-2.5 py-1 rounded-full bg-white border border-neutral-300 text-black hover:border-black whitespace-nowrap transition-colors font-semibold"
        >
          👶 Minor Passports
        </button>
        <button
          onClick={() => handleSend("Where is your Sonipat office located?")}
          className="px-2.5 py-1 rounded-full bg-white border border-neutral-300 text-black hover:border-black whitespace-nowrap transition-colors font-semibold"
        >
          📍 Sonipat Hub
        </button>
      </div>

      {/* Text Input Footer */}
      <div className="p-3 bg-white border-t border-neutral-200 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask any passport or document question..."
          className="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#FAF7F2] border border-neutral-300 text-black placeholder-neutral-400 text-sm sm:text-xs focus:outline-none focus:border-black"
        />
        <button
          type="button"
          onClick={() => handleSend()}
          className="min-w-[44px] min-h-[44px] px-3.5 rounded-xl bg-black hover:bg-neutral-800 text-white transition-colors flex items-center justify-center shadow-sm cursor-pointer shrink-0"
          aria-label="Send Message"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
