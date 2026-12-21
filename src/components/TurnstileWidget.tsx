"use client";
import React, { useEffect, useRef } from "react";
/* Cloudflare Turnstile, booking/forms only. Renders only when
   NEXT_PUBLIC_TURNSTILE_SITE_KEY is set in Cloudflare; otherwise the
   honeypot field in the form provides basic bot protection. */
export default function TurnstileWidget({ onToken }: { onToken: (t: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!siteKey || !ref.current) return;
    const w = window as unknown as { turnstile?: { render: (el: HTMLElement, o: object) => void } };
    const render = () => w.turnstile?.render(ref.current!, { sitekey: siteKey, callback: onToken });
    if (w.turnstile) { render(); return; }
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true; s.onload = render; document.head.appendChild(s);
  }, [siteKey, onToken]);
  if (!siteKey) return null;
  return <div ref={ref} className="my-2" aria-label="Security verification" />;
}
