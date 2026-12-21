import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import TrustCorner from "@/components/TrustCorner";
import TrustReviewsSection from "@/components/TrustReviewsSection";
import { BASE_URL, LOGO_URL, getHomepageJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = {
  title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
  description:
    "The Passports Experts — pan-India passport agent consultancy for passport renewal, tatkal passport, fresh, lost, damaged and correction cases. Normal passport work ₹499, Tatkaal ₹999, government fees separate. Passport Seva form filling, document pre-check and PSK/POPSK appointment guidance.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
    description:
      "Pan-India passport renewal, tatkal passport and fresh passport guidance — Passport Seva form filling, document pre-checks & PSK/POPSK appointment support across all 28 Indian states & UTs.",
    url: BASE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const GOVT_FEES: Array<[string, string, string]> = [
  ["Fresh / Renewal Passport (36 pages)", "₹2,500", "₹5,000"],
  ["Fresh / Renewal Passport (60 pages)", "₹3,500", "₹6,000"],
  ["Minor Passport — Fresh (Below 18 Years)", "₹1,750", "₹4,250"],
  ["Lost / Damaged Passport (36 pages)", "₹5,000", "₹7,500"],
  ["Lost / Damaged Passport (60 pages)", "₹6,000", "₹8,500"],
  ["Minor Lost / Damaged Passport", "₹4,250", "₹6,750"],
  ["Police Clearance Certificate (PCC) / Surrender / Misc.", "₹750", "—"],
  ["Certificate of Identity", "₹1,000", "—"],
];

export default function Home() {
  const homepageJsonLd = getHomepageJsonLd();

  return (
    <>
      <div aria-hidden className="page-accent page-accent--home" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <HomeClient />

      <section
        aria-label="Passport charges and government fees"
        className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-8"
      >
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-widest text-blue-700">
            Transparent Charges · No Hidden Fees
          </p>
          <h2 className="mt-2 text-3xl font-black text-blue-950 sm:text-4xl">
            Passport Government Fees + Our Charges
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Everything is clear in advance: the government fee below is paid directly to the Government of India, and our standard consultancy charge is separate. The government fee is non-refundable.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border-2 border-blue-200 bg-blue-50 p-6 text-center shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-blue-700">
              Normal Category — Our Charge
            </p>
            <p className="mt-2 text-5xl font-black text-blue-950">₹499</p>
            <p className="mt-2 text-sm text-gray-700">
              Fresh, renewal, correction, lost, damaged, minor, Annexure
              C/D, government employee — any passport work in the normal category.
            </p>
          </div>
          <div className="rounded-3xl border-2 border-amber-300 bg-amber-50 p-6 text-center shadow-sm">
            <p className="text-xs font-black uppercase tracking-widest text-amber-700">
              Tatkaal Category — Our Charge
            </p>
            <p className="mt-2 text-5xl font-black text-blue-950">₹999</p>
            <p className="mt-2 text-sm text-gray-700">
              Any passport work in the Tatkaal category — with form filling, document pre-check and appointment guidance.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100">
          <div className="bg-gradient-to-r from-blue-950 to-blue-700 px-5 py-4 text-white sm:px-7">
            <h3 className="text-xl font-black">
              Government Fee Table (Government of India)
            </h3>
            <p className="text-sm text-blue-200">
              Gazette Notification GSR 516(E), 20 June 2026 — effective from 1 July 2026
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-blue-50 text-sm uppercase tracking-wide text-blue-950">
                  <th className="px-5 py-3 font-black">Service</th>
                  <th className="px-5 py-3 font-black">Normal Government Fee</th>
                  <th className="px-5 py-3 font-black">Tatkaal Government Fee</th>
                </tr>
              </thead>
              <tbody>
                {GOVT_FEES.map(([service, normal, tatkaal], i) => (
                  <tr
                    key={service}
                    className={i % 2 ? "bg-gray-50" : "bg-white"}
                  >
                    <td className="px-5 py-3 font-semibold text-gray-800">
                      {service}
                    </td>
                    <td className="px-5 py-3 font-black text-blue-950">
                      {normal}
                    </td>
                    <td className="px-5 py-3 font-black text-amber-700">
                      {tatkaal}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 py-4 text-sm text-gray-600 sm:px-7">
            Example: Normal fresh passport = ₹2,500 government fee + ₹499 our charge. Tatkaal fresh = ₹5,000 government fee + ₹999 our charge. Full details:{" "}
            <Link
              className="font-bold text-blue-800 underline"
              href="/guide/passport-government-fees-table"
            >
              Passport Government Fees Table
            </Link>
            .
          </p>
        </div>

        <TrustReviewsSection />

        <TrustCorner />
      </section>
    </>
  );
}
