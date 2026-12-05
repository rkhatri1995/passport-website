export interface TatkaalDocumentItem {
  number: number;
  title: string;
  note?: string;
  minorEligible: boolean;
  recommended?: boolean;
}

export const TATKAAL_OFFICIAL_13_DOCUMENTS: TatkaalDocumentItem[] = [
  {
    number: 1,
    title:
      "PVC Aadhaar Card / Complete Original Aadhaar Letter / e-Aadhaar Card with digital signature verified mark issued by UIDAI or Aadhaar Card",
    note: "Small cut-out Aadhaar cards or smart cards printed by non-UIDAI entities are not accepted.",
    minorEligible: true,
    recommended: true,
  },
  {
    number: 2,
    title: "Permanent Account Number (PAN) Card",
    minorEligible: true,
  },
  {
    number: 3,
    title: "Student Photo Identity Card issued by a Recognized Educational Institution",
    minorEligible: true,
  },
  {
    number: 4,
    title: "Birth Certificate issued under the Registration of Births and Deaths Act, 1969 (18 of 1969)",
    minorEligible: true,
  },
  {
    number: 5,
    title: "Ration Card (latest or updated)",
    minorEligible: true,
  },
  {
    number: 6,
    title: "Last Passport issued (in case of re-issue only)",
    minorEligible: true,
  },
  {
    number: 7,
    title: "Electors Photo Identity Card (Voter ID / EPIC)",
    minorEligible: false,
  },
  {
    number: 8,
    title: "Driving Licence (valid and within the jurisdiction of the State of submission)",
    minorEligible: false,
  },
  {
    number: 9,
    title:
      "Bank Passbook, Kisan Passbook, or Post Office Passbook (with applicant’s photo attested and latest transaction updated)",
    minorEligible: false,
  },
  {
    number: 10,
    title: "Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC) Certificate",
    minorEligible: false,
  },
  {
    number: 11,
    title: "Arms License issued under the Arms Act, 1959 (54 of 1959)",
    minorEligible: false,
  },
  {
    number: 12,
    title:
      "Pension Documents (ex-servicemen’s Pension Book, Pension Payment Order for retired govt employees, Widow/Dependent Certificate, or Old Age Pension Order)",
    minorEligible: false,
  },
  {
    number: 13,
    title:
      "Service Photo Identity Card issued by State/Central Government, Public Sector Undertakings, local bodies, or Public Limited Companies",
    minorEligible: false,
  },
];

export const TATKAAL_INELIGIBLE_GENERAL = [
  "Major change in name (or change of father’s, mother’s, or spouse’s name in re-issue)",
  "Present address outside the jurisdiction of the Regional Passport Office (RPO)",
  "Minor applications with Annexure C (divorced/separated/single-parent custody disputes)",
  "Applicants with adverse police verification reports, watch-list flags, or Section 6(2)(e)/(f) court cases",
  "Applicants repatriated/deported to India or previously travelling on Emergency/forged passports",
  "Specific regional/naturalization categories requiring MHA or state-level verification",
];

export const TATKAAL_INELIGIBLE_REISSUE = [
  "Lost or stolen passport re-issue cases",
  "Passports damaged beyond recognition (illegible name, photo, or passport number)",
  "Re-issue of Short Validity Passports (SVP)",
  "Change/correction of Date of Birth, Place of Birth, sex, appearance, or signature",
];

export const TATKAAL_GUIDE_FAQS = [
  {
    q: "Is Aadhaar Card mandatory for the Tatkaal 3-out-of-13 documents rule?",
    a: "While any 3 documents from the official 13-document list technically satisfy the rule, carrying a valid UIDAI Aadhaar Card (PVC, e-Aadhaar, or original letter) is strongly recommended as one of the 3 proofs because PSK counters rely on Aadhaar for instant demographic verification.",
  },
  {
    q: "What is the Tatkaal document rule for minors (below 18 years)?",
    a: "Applicants below 18 years of age need to submit any 2 documents strictly from Serial Numbers 1 to 6 of the official list (Aadhaar, PAN, Student Photo ID, Birth Certificate, Ration Card, or previous Passport in re-issue cases), along with Annexure D.",
  },
  {
    q: "What if I only have 2 documents from the 13-document list?",
    a: "If you are 18 or older and only possess 2 documents from the official 13-document list, you will not qualify for the Tatkaal scheme and must apply under the Normal passport scheme instead (or obtain a 3rd eligible document such as a PAN or photo-attested Bank Passbook before applying).",
  },
  {
    q: "Is a Verification Certificate from a Gazetted Officer still required for Tatkaal?",
    a: "No. Under MEA notification G.S.R. 939(E) dated 16 December 2019, the Gazetted Officer Verification Certificate requirement was discontinued and replaced by the 3-out-of-13 self-contained document rule.",
  },
  {
    q: "How does post-police verification and dispatch timeline work for Tatkaal?",
    a: "Once your Tatkaal application is granted at the PSK/POPSK, your passport is typically dispatched on the 3rd working day (excluding the submission date) on a post-issuance police verification basis—meaning police verification takes place after the passport is printed and dispatched.",
  },
  {
    q: "Can I apply under Tatkaal if my passport is lost or damaged?",
    a: "Lost or stolen passports and passports damaged beyond recognition (where the passport number, name, or photo is illegible) are not eligible for Tatkaal. If your booklet is only minorly damaged with all details legible, Tatkaal re-issue remains subject to RPO approval.",
  },
];
