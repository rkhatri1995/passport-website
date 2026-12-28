import React from "react";
import type { Metadata } from "next";
import LegalDocumentLayout, { type LegalSectionBlock } from "@/components/LegalDocumentLayout";
import { BASE_URL, LOGO_URL, getBreadcrumbJsonLd } from "@/lib/jsonLd";

const PAGE_URL = `${BASE_URL}/payment-policy`;

export const metadata: Metadata = {
  title: "Payment, Refund & Cancellation Policy | The Passports Experts",
  description:
    "Payment, refund, and cancellation policy explaining statutory government fees vs. Pay After Work consultancy charges, call bookings, and duplicate payment resolution.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Payment, Refund & Cancellation Policy | The Passports Experts",
    description:
      "Clear rules separating official government portal fees from case-by-case consultancy charges at The Passports Experts.",
    url: PAGE_URL,
    type: "website",
    siteName: "The Passports Experts",
    images: [{ url: LOGO_URL, alt: "The Passports Experts" }],
  },
};

const breadcrumbSchema = getBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Payment & Refund Policy", path: "/payment-policy" },
]);

const SECTIONS: LegalSectionBlock[] = [
  {
    heading: "1. Separation of Government Fees & Consultancy Charges",
    paragraphs: [
      "All applications involve two completely separate components: (a) statutory government fees payable directly to the concerned official government portal (such as Passport Seva at passportindia.gov.in, UIDAI, Income Tax / NSDL / UTIITSL, or state municipal portals), and (b) private documentation consultancy charges payable to The Passports Experts for optional assistance.",
      "Statutory government portal fees are governed strictly by the respective government authority's rules and are generally non-refundable once an application or appointment fee transaction is completed on the government portal.",
    ],
  },
  {
    heading: "2. Case-by-Case Consultancy Quotes & Pay After Work",
    paragraphs: [
      "We do not publish a single fixed assistance price list across mixed case types. Any private consultancy charge is quoted clearly case-by-case over WhatsApp (7082942901) or phone call based on application complexity, after reviewing your documents.",
      "Under our Pay After Work practice, consultancy charges are collected only after your government online form has been prepared and filled and the statutory government fee has been paid as agreed.",
    ],
  },
  {
    heading: "3. Cancellation & Non-Refundability After Service Delivery",
    paragraphs: [
      "You may cancel an onboarding request before our team begins preparing your online application or conducting document drafting/pre-audit work.",
      "Once the agreed form-filling, document verification/drafting, or slot assistance work has been completed and delivered to you, the private consultancy charge for that completed service is non-refundable. Non-approval, counter holds caused by undisclosed mismatches, missed PSK/POPSK appointments, or adverse police verification outcomes do not qualify for a refund of completed consultancy work or statutory government fees.",
    ],
  },
  {
    heading: "4. Consultation Call Bookings",
    paragraphs: [
      "Your first introductory 10-minute consultation call is offered free of charge. If a follow-up consultation call carries a booking fee, the applicable fee is disclosed transparently on the booking screen prior to payment or confirmation.",
      "If you need to reschedule an upcoming consultation slot, please notify us on WhatsApp (7082942901) or email before the scheduled slot time.",
    ],
  },
  {
    heading: "5. Duplicate or Technical Payment Errors",
    paragraphs: [
      "In the event of a duplicate payment, excess debit, or failed technical payment transaction made directly to The Passports Experts, please share your transaction reference ID, payment date, and registered phone number via email (infotech@thepassportsexperts.com) or WhatsApp (7082942901).",
      "Upon verification with bank or payment gateway settlement records, confirmed duplicate or erroneous excess payments are refunded back to the original payment source.",
    ],
  },
];

export default function PaymentPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LegalDocumentLayout
        currentPath="/payment-policy"
        title="Payment, Refund & Cancellation Policy"
        subtitle="Clear separation between official government fees and Pay After Work consultancy charges, call bookings, and technical refund handling."
        calloutTitle="Pay After Work & Transparent Fee Separation"
        calloutBody="Government portal fees are paid directly for statutory submission and follow authority rules. Consultancy charges are quoted case-by-case via WhatsApp or call and collected after government form filling and government fee payment."
        sections={SECTIONS}
      />
    </>
  );
}
