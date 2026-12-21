import React from "react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Charges | Passport ₹499, Tatkaal ₹999 — The Passports Experts",
  description:
    "Transparent charges by The Passports Experts: New Passport ₹499, Renewal ₹499, Minor Passport ₹499, Tatkaal ₹999, PCC ₹249, Lost/Damaged ₹499, Voter Card ₹199, Aadhaar update ₹75, New PAN ₹107 including government fee. Pay After Work.",
  alternates: { canonical: "https://thepassportsexperts.com/charges" },
  openGraph: {
    title: "Our Charges | The Passports Experts",
    description:
      "New Passport ₹499 · Tatkaal ₹999 · Voter ₹199 · Aadhaar update ₹75 · PAN ₹107. Pay After Work.",
    url: "https://thepassportsexperts.com/charges",
    type: "website",
    siteName: "The Passports Experts",
  },
};

type Charge = { service: string; charge: string; note: string };

const PASSPORT_CHARGES: Charge[] = [
  { service: "New / Fresh Passport", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  { service: "Passport Renewal / Reissue", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  { service: "Minor Passport", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  { service: "Tatkaal Passport", charge: "₹999", note: "Our assistance charge. Government fee separate." },
  { service: "Lost Passport", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  { service: "Damaged Passport", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  { service: "Address Change in Passport", charge: "₹499", note: "Our assistance charge. Government fee separate." },
  {
    service: "Correction in Passport — Spouse / Father / Mother Name",
    charge: "₹1,999",
    note: "Our assistance charge. Government fee separate.",
  },
  {
    service: "PCC — Police Clearance Certificate",
    charge: "₹249",
    note: "Our assistance charge. Government fee separate.",
  },
  {
    service: "Annexure C / D — Form Filling",
    charge: "₹99",
    note: "Form filling charge.",
  },
  {
    service: "Gazette / Major Name Change",
    charge: "₹2,999",
    note: "Our assistance charge. Government / publication charges separate.",
  },
  {
    service: "MEA Apostille",
    charge: "As per document",
    note: "Charge depends on the document. First call is FREE — ask us.",
  },
  {
    service: "NRI Passport",
    charge: "As per passport",
    note: "Charge depends on the passport category and case. First call is FREE — ask us.",
  },
  {
    service: "Visa Assistance / FRRO",
    charge: "As per visa",
    note: "Charge depends on the visa type and case. First call is FREE — ask us.",
  },
  {
    service: "Emergency Certificate (EC) Case",
    charge: "As per rule",
    note: "Charge depends on the case and applicable rules. First call is FREE — ask us.",
  },
];

const DOCUMENT_CHARGES: Charge[] = [
  { service: "Voter Card — New / Correction", charge: "₹199", note: "Our charge." },
  { service: "Aadhaar Card — Address Update", charge: "₹75", note: "Our charge." },
  { service: "Aadhaar — Mobile Number Update", charge: "₹75", note: "Our charge." },
  { service: "Aadhaar — Email ID Update", charge: "₹75", note: "Our charge." },
  {
    service: "Newborn Baby Aadhaar (Child Under 5 Years)",
    charge: "₹0 — FREE",
    note: "No charge for children below 5 years.",
  },
  {
    service: "New PAN Card",
    charge: "₹107",
    note: "Including government fee.",
  },
  {
    service: "PAN Card Correction",
    charge: "₹99 + ₹107",
    note: "Our charge ₹99. Government fee ₹107 separate.",
  },
  {
    service: "Aadhaar PVC Card Order",
    charge: "₹75 + ₹25",
    note: "Our charge ₹75. Government fee ₹25 separate for PVC card order.",
  },
  { service: "Marriage Certificate", charge: "₹4,999", note: "Our charge." },
  { service: "Income Certificate", charge: "₹99", note: "Our charge." },
  { service: "MSME Certificate", charge: "₹499", note: "Our charge." },
  { service: "MSME Certificate Reprint", charge: "₹199", note: "Our charge." },
  {
    service: "Domicile Certificate",
    charge: "₹30",
    note: "Official government fee ₹30. Assistance charge — confirm on call.",
  },
  {
    service: "Caste Certificate",
    charge: "₹30",
    note: "Official government fee ₹30. Assistance charge — confirm on call.",
  },
];

function ChargeTable({ title, rows }: { title: string; rows: Charge[] }) {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-6">
      <h2 className="mb-4 text-2xl font-bold text-slate-900">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full text-left text-sm sm:text-base">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Charge</th>
              <th className="px-4 py-3 font-semibold">Note</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.service} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                <td className="px-4 py-3 font-medium text-slate-900">{row.service}</td>
                <td className="whitespace-nowrap px-4 py-3 font-bold text-emerald-700">
                  {row.charge}
                </td>
                <td className="px-4 py-3 text-slate-600">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ChargesPage() {
  return (
    <main className="bg-white pb-16"><div aria-hidden className="page-accent page-accent--charges" />
      <section className="bg-slate-900 px-4 py-14 text-center text-white">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-amber-400">
          The Passports Experts · Since 2011 · MSME Registered
        </p>
        <h1 className="text-3xl font-extrabold sm:text-5xl">
          Our Charges — Clear and Transparent
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-300">
          New Passport ₹499 · Tatkaal ₹999 · The government fee is separate and non-refundable. Work first, payment afterwards.
        </p>
        <p className="mx-auto mt-6 inline-block animate-pulse rounded-full border-2 border-red-500 bg-red-600 px-6 py-2 text-lg font-extrabold uppercase tracking-wide">
          ⚡ Pay After Work
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
          Pay our charge only after we fill your government form and your
          government payment is done.
        </p>
      </section>

      <ChargeTable title="Passport Services — Assistance Charges" rows={PASSPORT_CHARGES} />
      <ChargeTable title="Document Services — Charges" rows={DOCUMENT_CHARGES} />

      <section className="mx-auto w-full max-w-4xl px-4 py-6 text-center">
        <p className="text-slate-600">
          Cannot find a service here?{" "}
          <span className="font-bold text-red-600">First call is FREE</span> — ask us anything and we will provide complete information.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/917082942901"
            className="rounded-full bg-emerald-600 px-6 py-3 font-bold text-white shadow hover:bg-emerald-700"
          >
            💬 WhatsApp: 7082942901
          </a>
          <Link
            href="/book-call"
            className="rounded-full bg-slate-900 px-6 py-3 font-bold text-white shadow hover:bg-slate-700"
          >
            Book FREE First Call
          </Link>
          <Link
            href="/guide/passport-government-fees-table"
            className="rounded-full border border-slate-300 px-6 py-3 font-bold text-slate-900 hover:bg-slate-50"
          >
            Government Fees Table
          </Link>
        </div>
        <p className="mt-8 text-xs text-slate-500">
          The Passports Experts is a private consultancy, not affiliated with
          MEA, RPO, PSK/POPSK or any government office. Final decision is always
          of the concerned authority. Government fees are non-refundable.
        </p>
      </section>
    </main>
  );
}
