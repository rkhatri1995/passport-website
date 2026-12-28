export type FaqCategoryId =
  | "tatkaal"
  | "documents"
  | "appointments"
  | "minor-renewal";

export interface DetailedFaqItem {
  id: string;
  category: FaqCategoryId;
  q: string;
  summary: string;
  bullets: string[];
}

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const FAQ_CATEGORIES: FaqCategoryMeta[] = [
  {
    id: "tatkaal",
    label: "Tatkaal & Urgent Passports",
    shortLabel: "Tatkaal & Urgent",
    description: "Fast-track eligibility, 3-of-13 document rules, and urgent slot timelines.",
  },
  {
    id: "documents",
    label: "Documents, Name & Address Corrections",
    shortLabel: "Documents & Corrections",
    description: "Name mismatches, Gazette notifications, ECNR rules, and address proofs.",
  },
  {
    id: "appointments",
    label: "POPSK Appointments & Police Verification",
    shortLabel: "POPSK & Verification",
    description: "Slot booking, Pre-PV vs. Post-PV, ARN tracking, and counter readiness.",
  },
  {
    id: "minor-renewal",
    label: "Minor, Renewal & Lost/Damaged Passports",
    shortLabel: "Minor, Renewal & Lost",
    description: "Newborn Annexure D, expiring booklets, FIR/NCR, and Annexure F re-issue.",
  },
];

export const DETAILED_FAQS: DetailedFaqItem[] = [
  // 1. Tatkaal & Urgent Passports
  {
    id: "tatkaal-3-of-13",
    category: "tatkaal",
    q: "What is the Tatkaal 3-of-13 documents rule in India?",
    summary:
      "Under the MEA Tatkaal scheme, applicants must present at least 3 original identity/address documents from the official 13-document list with zero name or date-of-birth mismatches.",
    bullets: [
      "Commonly accepted documents include Aadhaar Card, PAN Card, Voter ID, Driving License, and Bank/Post Office Passbook with photo.",
      "Class 10th/12th Marksheet, Birth Certificate, Electricity/Water Bill, and Service Photo ID also qualify when details match exactly.",
      "Even a single-letter spelling discrepancy between two documents can shift the application back to Normal mode at the PSK counter.",
    ],
  },
  {
    id: "tatkaal-timeline",
    category: "tatkaal",
    q: "How fast is a Tatkaal passport dispatched after the PSK appointment?",
    summary:
      "Once biometrics and counter verification succeed at the PSK, Tatkaal passports are typically printed and dispatched within 1 to 3 working days.",
    bullets: [
      "Police Verification for Tatkaal cases is normally conducted on a Post-PV basis after the passport is issued.",
      "Urgent travel slots are routed through major PSKs like PSK Jhandewalan, Shalimar Place, or your nearest RPO-enabled PSK.",
      "Total turnaround depends on slot availability and clean, pre-audited documentation on appointment day.",
    ],
  },
  {
    id: "tatkaal-eligibility-restrictions",
    category: "tatkaal",
    q: "Who is NOT eligible for Tatkaal passport processing?",
    summary:
      "Certain complex cases—such as major name changes, lost/stolen passports, or applicants with adverse police records—are restricted from Tatkaal and must go through Normal verification.",
    bullets: [
      "Applicants requiring a complete surname or first-name change via Central Gazette cannot use Tatkaal.",
      "Lost or severely damaged passports requiring Annexure F verification generally require Pre-Police Verification.",
      "Minor spelling corrections or address updates may qualify only if 3 matching documents reflect the exact updated particulars.",
    ],
  },
  {
    id: "tatkaal-vs-normal-fees",
    category: "tatkaal",
    q: "What is the difference between Normal and Tatkaal government fees?",
    summary:
      "Under Gazette G.S.R. 516(E) (w.e.f. 1 July 2026), Tatkaal applications carry an additional ₹2,500 expedited government fee over the standard Normal passport fee.",
    bullets: [
      "Normal 36-page adult passport: ₹2,500 government fee (60-page jumbo booklet: ₹3,500).",
      "Tatkaal 36-page adult passport: ₹5,000 government fee (60-page jumbo booklet: ₹6,000).",
      "Government fees are paid directly on the Passport Seva portal; private consultancy charges are separate.",
    ],
  },

  // 2. Documents, Name & Address Corrections
  {
    id: "name-mismatch-fix",
    category: "documents",
    q: "How do I fix a name or surname mismatch between Aadhaar, PAN, and 10th certificate?",
    summary:
      "Minor spacing or initial differences can often be resolved with supporting IDs or an affidavit, while major name changes require newspaper ads and a Central Gazette notification.",
    bullets: [
      "Minor mismatch (e.g., Kumar vs. K.): Align Aadhaar/PAN first or prepare a notarized discrepancy affidavit if permitted.",
      "Major name/surname change: Requires two local/national newspaper publications + Gazette of India notification.",
      "Pre-auditing your IDs before booking prevents counter objections and repeat PSK visits.",
    ],
  },
  {
    id: "ecnr-eligibility",
    category: "documents",
    q: "What is ECNR status and which documents qualify for it?",
    summary:
      "ECNR (Emigration Check Not Required) allows hassle-free international travel for employment or tourism without needing emigration clearance.",
    bullets: [
      "Class 10th (Matriculation) or higher educational pass certificate automatically qualifies you for ECNR.",
      "Income Tax payers, government employees, and applicants aged 50+ also qualify under specific MEA categories.",
      "Children under 18 years are granted ECNR status if their parents hold ECNR passports or meet educational criteria.",
    ],
  },
  {
    id: "address-proof-rent-hostel",
    category: "documents",
    q: "Which address proofs are accepted if I live in a rented house or hostel?",
    summary:
      "Tenants and students can apply using a registered rent agreement, bank passbook, or Aadhaar updated to the current residential address.",
    bullets: [
      "Accepted proofs include Aadhaar Card, registered Rent Agreement (typically valid 1+ year), and active nationalized Bank Passbook.",
      "College/university bonafide certificate with hostel address works for students residing on campus.",
      "Always mention all residential addresses from the past 1 year accurately to avoid Police Verification delays.",
    ],
  },
  {
    id: "annexure-j-spouse",
    category: "documents",
    q: "Can I add my spouse's name without a Marriage Certificate?",
    summary:
      "Yes, MEA permits adding a spouse's name using Annexure J (joint declaration) signed by both spouses along with supporting photo IDs.",
    bullets: [
      "Annexure J requires a joint photograph and signatures of both husband and wife.",
      "Both spouses' Aadhaar Cards or existing passports should be carried in original to the PSK.",
      "A formal Marriage Certificate is optional when Annexure J is properly executed and verified.",
    ],
  },

  // 3. POPSK Appointments & Police Verification
  {
    id: "popsk-vs-psk",
    category: "appointments",
    q: "What is the difference between a POPSK and a main PSK?",
    summary:
      "A POPSK (Post Office Passport Seva Kendra) operates inside a Head Post Office for local convenience, while a main PSK handles higher daily volumes and complex RPO escalations.",
    bullets: [
      "Both POPSK and PSK follow the exact same MEA biometric, document verification, and fee rules.",
      "Normal Fresh, Renewal, and Minor applications are smoothly processed at local POPSKs (like Sonipat POPSK).",
      "Tatkaal and complex RPO-level clearances are often scheduled at main PSKs for faster slot availability.",
    ],
  },
  {
    id: "pre-pv-vs-post-pv",
    category: "appointments",
    q: "When is Police Verification done—before or after passport printing?",
    summary:
      "Fresh Normal applications usually undergo Pre-Police Verification before printing, whereas Tatkaal and clean Renewals often qualify for Post-PV or No-PV.",
    bullets: [
      "Pre-PV: Local police station verifies your address and identity before the passport is printed (typically 7–15 days).",
      "Post-PV: Passport is dispatched first (common in Tatkaal), and police verification happens afterward.",
      "No-PV: Applicable for clean renewals with no change in address or personal particulars.",
    ],
  },
  {
    id: "what-to-carry-psk",
    category: "appointments",
    q: "What must I carry to my PSK or POPSK appointment?",
    summary:
      "You must carry your printed Appointment Application Receipt along with all original documents and one set of self-attested photocopies.",
    bullets: [
      "Original Aadhaar, PAN/Voter ID, 10th Marksheet, and old passport (for Renewal/Re-issue).",
      "Printed ARN / Appointment Slip (SMS alone is sometimes insufficient at entry gates).",
      "Arrive 15–20 minutes before your reporting slot; mobile phones are allowed inside on silent mode.",
    ],
  },
  {
    id: "missed-reschedule-slot",
    category: "appointments",
    q: "What happens if I miss my PSK appointment or need to reschedule?",
    summary:
      "You can reschedule your PSK/POPSK appointment online up to 3 times within 1 year of fee payment without paying the government fee again.",
    bullets: [
      "Rescheduling is available through your Passport Seva login before the slot date or after a missed slot.",
      "After 3 reschedules/cancellations, the application fee expires and a fresh payment is required.",
      "Our desk monitors daily slot releases so you can lock the earliest available date.",
    ],
  },

  // 4. Minor, Renewal & Lost/Damaged Passports
  {
    id: "minor-passport-rules",
    category: "minor-renewal",
    q: "What are the requirements for a Minor or Newborn passport (<18 years)?",
    summary:
      "Minor applications require the child's Birth Certificate, both parents' passports or IDs, and a duly signed Annexure D consent declaration.",
    bullets: [
      "Annexure D must be signed by both parents; if one parent is abroad or unavailable, Annexure C applies.",
      "Minors under 15 years receive a 5-year validity passport (or until age 18, whichever is earlier).",
      "Newborns and infants must be physically present at the PSK/POPSK for biometric/photo capture.",
    ],
  },
  {
    id: "renewal-before-expiry",
    category: "minor-renewal",
    q: "How early can I apply for a Passport Renewal / Re-issue?",
    summary:
      "You can apply for passport renewal up to 1 year before its expiry date, or anytime after it has expired or run out of visa pages.",
    bullets: [
      "Most countries require at least 6 months of passport validity for visa stamping and boarding.",
      "If your passport expired more than 3 years ago, a fresh Police Verification will be triggered.",
      "Exhausted pages, damaged covers, or appearance changes also qualify for Re-issue.",
    ],
  },
  {
    id: "lost-damaged-passport",
    category: "minor-renewal",
    q: "What is the process for a Lost, Stolen, or Damaged passport?",
    summary:
      "Lost or stolen passports require an immediate Police FIR/NCR report and Annexure F declaration, while damaged passports require Annexure F explaining the damage.",
    bullets: [
      "File a Lost Document Report / FIR at your local police station or online state police portal first.",
      "Complete Annexure F detailing when, where, and how the passport was lost or damaged.",
      "Carry photocopies of the lost passport (if available) plus fresh identity/address originals to the PSK.",
    ],
  },
  {
    id: "whatsapp-precheck-benefit",
    category: "minor-renewal",
    q: "How does your WhatsApp document pre-check help before I apply?",
    summary:
      "Our specialists audit your Aadhaar, PAN, marksheet, and old passport photos on WhatsApp before filing so zero spelling or annexure errors reach the PSK.",
    bullets: [
      "Catches name, father/mother name, and DOB discrepancies before government fee payment.",
      "Confirms whether you qualify for Tatkaal 3-of-13 or need Normal verification.",
      "Saves repeat trips to the POPSK/PSK and speeds up final dispatch across India.",
    ],
  },
];

export const DETAILED_FAQ_SCHEMA_ITEMS = DETAILED_FAQS.map((item) => ({
  q: item.q,
  a: `${item.summary} ${item.bullets.join(" ")}`,
}));
