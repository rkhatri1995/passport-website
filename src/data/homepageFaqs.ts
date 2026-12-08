export interface HomepageFAQItem {
  q: string;
  a: string;
}

export interface HomepageFAQCategory {
  id: string;
  title: string;
  count: number;
  description: string;
  items: HomepageFAQItem[];
}

export const HOMEPAGE_FAQ_DATA: HomepageFAQCategory[] = [
  {
    id: "pan-india-online",
    title: "Pan-India Online Process",
    count: 5,
    description:
      "How our remote document pre-check and PSK/POPSK appointment support works across all Indian states.",
    items: [
      {
        q: "Can I use your passport consultancy from any city or state in India?",
        a: "Yes. All document pre-checks, Passport Seva form preparation, Annexure drafting, and PSK/POPSK slot guidance are handled 100% online via WhatsApp and phone across all 28 states and 8 union territories. You only visit your local PSK or POPSK in person for biometrics.",
      },
      {
        q: "Are you a government website or affiliated with passportindia.gov.in?",
        a: "No. The Passports Experts is an independent private documentation consultancy. Official passport applications can always be submitted directly at passportindia.gov.in. Our consultancy fee is separate from statutory government fees.",
      },
      {
        q: "Do I still need to visit the Passport Seva Kendra (PSK/POPSK) in person?",
        a: "Yes. Under Ministry of External Affairs (MEA) rules, every applicant must appear in person at their scheduled PSK or POPSK for live photograph capture, fingerprint biometrics, and original document verification.",
      },
      {
        q: "What documents are required for a fresh adult Indian passport?",
        a: "Typically you need Proof of Identity and Present Address (such as Aadhaar Card, Voter ID, utility bill, or bank passbook with photo) and Proof of Date of Birth (Birth Certificate or 10th class marksheet/certificate for Non-ECR status).",
      },
      {
        q: "Can I apply if my Aadhaar, PAN, or 10th certificate has a spelling or date mismatch?",
        a: "PSK counters strictly flag mismatched names, parent names, or dates of birth. Before you book a slot, we review your documents and advise whether an Aadhaar update, affidavit, or Central Gazette notification is required first.",
      },
    ],
  },
  {
    id: "tatkaal",
    title: "Tatkaal Assistance",
    count: 4,
    description:
      "Eligibility rules, 3-of-13 document verification, and realistic post-PSK dispatch timelines.",
    items: [
      {
        q: "What is the difference between Normal and Tatkaal passport processing?",
        a: "Normal processing generally involves pre-issuance police verification and takes longer depending on local RPO/police timelines. Tatkaal applications receive priority processing—typically dispatched in 1 to 3 working days after successful PSK biometrics—with post-issuance police verification, subject to MEA eligibility.",
      },
      {
        q: "What is the Tatkaal 3-of-13 document rule?",
        a: "For adult Tatkaal applications, MEA guidelines require submitting specified combinations from the approved identity/address document list (such as Aadhaar, PAN, Voter ID, Driving Licence, Bank Passbook, Ration Card, etc.) with exact name and DOB consistency across every document.",
      },
      {
        q: "Who is not eligible for Tatkaal passport processing?",
        a: "Applicants with major name/surname changes, severely damaged/unrecognizable booklets, certain citizenship/parentage complexities, or prior adverse police verification flags generally must apply under the Normal category.",
      },
      {
        q: "Does a private consultant have a special quota for Tatkaal appointments?",
        a: "No. Appointment slots open strictly on the official Passport Seva system. Our team monitors RPO slot release windows and prepares an error-free file beforehand so your slot is not wasted at the PSK counter.",
      },
    ],
  },
  {
    id: "renewal",
    title: "Renewal & Re-issue",
    count: 4,
    description:
      "Expired booklets, exhausted pages, address updates, and 36-page vs. 60-page selection.",
    items: [
      {
        q: "When should I apply for an Indian passport renewal (re-issue)?",
        a: "You can apply for re-issue up to 1 year before your passport expires, if it has already expired, if pages are exhausted, or if you need to update personal details such as your address, spouse name, or appearance.",
      },
      {
        q: "What documents are needed for a straightforward passport renewal with no changes?",
        a: "If there is no change in personal particulars or address, you primarily need your original old passport along with self-attested copies of the first two and last two pages (and observation/ECNR pages if applicable).",
      },
      {
        q: "Should I choose a 36-page or 60-page jumbo passport booklet?",
        a: "Frequent international travelers should choose the 60-page booklet to avoid early page exhaustion. Occasional travelers usually choose the standard 36-page booklet.",
      },
      {
        q: "What if I want to update my residential address during passport renewal?",
        a: "Submit any valid current address proof in your name—such as Aadhaar, Voter ID, registered rent agreement, utility bill, or scheduled bank passbook—matching your current residence for police verification.",
      },
    ],
  },
  {
    id: "lost-minor",
    title: "Lost, Damaged & Minor",
    count: 4,
    description:
      "Annexure F lost-passport filings, Annexure D minor consent, and spouse Annexure J.",
    items: [
      {
        q: "What is required to replace a lost or stolen Indian passport?",
        a: "You must file a police FIR/lost report, submit a completed Annexure F declaration detailing how the passport was lost, and apply for Re-issue under the Lost Passport category with valid identity and address proofs.",
      },
      {
        q: "What documents are needed for a minor (child below 18) passport?",
        a: "A minor application requires the child's Birth Certificate, Annexure D signed by both parents (or Annexure C in specific single-parent cases), and valid copies of both parents' passports or Aadhaar/ID proofs.",
      },
      {
        q: "How do I add my spouse's name without a marriage certificate?",
        a: "If a registered marriage certificate is unavailable, MEA allows a Joint Declaration in Annexure J signed by both spouses along with valid identity/address proofs.",
      },
      {
        q: "When is a Central Gazette Notification needed for a passport?",
        a: "If you have changed your full name or have a major spelling/surname discrepancy between your old passport, Aadhaar, and educational certificates, a Gazette Notification plus two newspaper clippings is required.",
      },
    ],
  },
  {
    id: "police-verification",
    title: "Police Verification & PCC",
    count: 4,
    description:
      "Pre-PV vs. Post-PV rules, address tenure requirements, and Police Clearance Certificates.",
    items: [
      {
        q: "How does passport police verification work across India?",
        a: "After biometrics at your PSK/POPSK, your file goes digitally to your local police station. An officer verifies your physical address stay and identity documents (often with two local witness references) before clearing the report.",
      },
      {
        q: "What if I have lived at my current rented address for less than 1 year?",
        a: "You must declare all residential addresses from the past 12 months in the application form. Police verification may be triggered for both your current and previous addresses.",
      },
      {
        q: "What is a Police Clearance Certificate (PCC) and who needs it?",
        a: "A PCC is an official MEA clearance certificate required for long-term work permits, permanent residency (PR), employment visas, or immigration to countries such as Canada, UAE, UK, Australia, or Schengen nations.",
      },
      {
        q: "Can I track my application and police verification status online?",
        a: "Yes. Using your 15-digit Application Reference Number (ARN) or File Number on passportindia.gov.in or the mPassport Seva app, you can track PSK clearance, police verification, printing, and Speed Post dispatch.",
      },
    ],
  },
];

export const HOMEPAGE_FAQ_SCHEMA_ITEMS: HomepageFAQItem[] =
  HOMEPAGE_FAQ_DATA.flatMap((cat) => cat.items);
