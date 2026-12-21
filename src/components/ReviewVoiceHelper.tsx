"use client";

import { useRef, useState } from "react";

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
};

export const GOOGLE_WRITE_REVIEW_URL =
  "https://www.google.com/maps?cid=3929258147242883571";

export default function ReviewVoiceHelper() {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const startListening = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Recognition) {
      setMessage("Voice typing is not supported in this browser. Please type your review below.");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
    };
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setMessage("Voice typing stopped. Please allow microphone access or type your review.");
    };
    recognitionRef.current = recognition;
    setMessage("");
    setListening(true);
    recognition.start();
  };

  const copyAndOpen = async () => {
    if (text.trim()) {
      try {
        await navigator.clipboard.writeText(text.trim());
        setMessage("Your review text is copied. Paste it on Google and post it in your own words.");
      } catch {
        setMessage("Copy was not allowed by the browser. Please copy the text manually before opening Google.");
      }
    }
    window.open(GOOGLE_WRITE_REVIEW_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
      <h3 className="text-lg font-black">Write your review easily</h3>
      <p className="mt-1 text-sm text-blue-100">
        Speak or type your honest experience in your own words, copy it, and post it on Google.
      </p>
      <label htmlFor="review-text" className="sr-only">Your review</label>
      <textarea
        id="review-text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={4}
        placeholder="Write your genuine experience here..."
        className="mt-4 w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-blue-950 placeholder:text-slate-500"
      />
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={listening ? () => recognitionRef.current?.stop() : startListening}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-black text-blue-950 shadow hover:bg-blue-50"
        >
          {listening ? "Stop voice typing" : "🎤 Speak your review"}
        </button>
        <button
          type="button"
          onClick={copyAndOpen}
          className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-black text-blue-950 shadow hover:bg-amber-300"
        >
          Copy &amp; Write Review on Google →
        </button>
      </div>
      {message ? <p className="mt-3 text-sm font-semibold text-amber-200">{message}</p> : null}
    </div>
  );
}
