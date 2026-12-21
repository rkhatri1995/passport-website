import React from "react";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { BASE_URL, LOGO_URL, getHomepageJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
  description:
    "The Passports Experts — pan-India passport agent consultancy for passport renewal, tatkal passport, fresh, lost, damaged and correction cases. Passport Seva form filing, document pre-check and PSK/POPSK appointment guidance. Govt fees separate.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
    description:
      "Pan-India passport renewal, tatkal passport and fresh passport guidance — Passport Seva form filing, document pre-checks & PSK/POPSK appointment support across all 28 Indian states & UTs.",
    url: BASE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

export default function Home() {
  const homepageJsonLd = getHomepageJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <HomeClient />
      <section aria-label="Passport government fees" className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-bold text-center">Passport Government Fees (Sarkari Fee)</h2>
        <p className="mt-2 text-center text-gray-600">Neeche sirf Government of India ki fee hai. Hamari consultancy charge isse alag hai — kaam shuru karne se pehle saaf bata di jati hai. Govt fee non-refundable hoti hai.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead><tr className="bg-gray-100"><th className="border px-3 py-2">Service</th><th className="border px-3 py-2">Normal</th><th className="border px-3 py-2">Tatkaal</th></tr></thead>
            <tbody>
              <tr><td className="border px-3 py-2">Fresh / Renewal Passport (36 pages)</td><td className="border px-3 py-2">₹2,500</td><td className="border px-3 py-2">₹5,000</td></tr>
              <tr><td className="border px-3 py-2">Fresh / Renewal Passport (60 pages)</td><td className="border px-3 py-2">₹3,500</td><td className="border px-3 py-2">₹6,000</td></tr>
              <tr><td className="border px-3 py-2">Minor Passport — Fresh (18 saal se kam)</td><td className="border px-3 py-2">₹1,750</td><td className="border px-3 py-2">₹4,250</td></tr>
              <tr><td className="border px-3 py-2">Lost / Damaged Passport (36 pages)</td><td className="border px-3 py-2">₹5,000</td><td className="border px-3 py-2">₹7,500</td></tr>
              <tr><td className="border px-3 py-2">Lost / Damaged Passport (60 pages)</td><td className="border px-3 py-2">₹6,000</td><td className="border px-3 py-2">₹8,500</td></tr>
              <tr><td className="border px-3 py-2">Minor Lost / Damaged Passport</td><td className="border px-3 py-2">₹4,250</td><td className="border px-3 py-2">₹6,750</td></tr>
              <tr><td className="border px-3 py-2">Police Clearance Certificate (PCC) / Surrender / Misc. services</td><td className="border px-3 py-2" colSpan={2}>₹750</td></tr>
              <tr><td className="border px-3 py-2">Certificate of Identity</td><td className="border px-3 py-2" colSpan={2}>₹1,000</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-center text-sm text-gray-500">Fees Gazette Notification GSR 516(E) dated 20 June 2026 ke hisaab se hain, jo 1 July 2026 se lagu hain. Poori detail: <a className="underline" href="/guide/passport-government-fees-table">Passport Government Fees Table</a>. Sawal ho to WhatsApp karein: 7082942901.</p>
      </section>

    </>
  );
}
