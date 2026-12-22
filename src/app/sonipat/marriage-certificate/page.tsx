
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter, GoogleReviewsBox } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Marriage Certificate in Sonipat",
  description: "Marriage certificate assistance in Sonipat, Haryana by The Passports Experts. Our charge Rs 4,999. First call FREE.",
  alternates: { canonical: "https://thepassportsexperts.com/sonipat/marriage-certificate" },
};

export default function Page() {
  return (
    <div className="tpe-readable"><SiteHeader />
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-8">
      <p className="text-sm font-black uppercase tracking-widest text-blue-800">The Passports Experts Guidance</p>
      <h1 className="text-4xl font-black text-blue-950">Marriage Certificate in Sonipat</h1>
      <div className="flex flex-wrap gap-2">
        <span className="tpe-badge bg-blue-950 text-white">MSME Certified</span>
        <span className="tpe-badge bg-amber-400 text-blue-950">Our charge ₹4,999</span>
        <span className="tpe-badge bg-blue-100 text-blue-950">Sonipat, Haryana</span>
        <span className="tpe-badge bg-emerald-100 text-emerald-900">First call FREE</span>
      </div>
      <section className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm">
        <p className="leading-relaxed text-slate-800">We assist with marriage certificate documentation and application guidance in Sonipat. Our charge is ₹4,999. Government process and approval remain with the concerned authority, and we do not guarantee approval.</p>
        <p className="mt-4 leading-relaxed text-slate-800">Visit us at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001. Open daily 6 AM to 10 PM. Call <a className="font-bold underline" href="tel:+917082942901">7082942901</a>.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/book-call" className="rounded-full bg-amber-400 px-6 py-3 font-black text-blue-950">Book FREE First Call</Link>
          <Link href="/price" className="rounded-full border-2 border-blue-950 px-6 py-3 font-black text-blue-950">See Price</Link>
          <Link href="/" className="rounded-full border border-slate-300 px-6 py-3 font-black text-blue-950">Back to Home</Link>
        </div>
      </section>
      <GoogleReviewsBox />
    </main><SiteFooter /></div>
  );
}
