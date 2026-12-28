export interface ServicePillarFaq {
  q: string;
  a: string;
}

export interface ServicePillarData {
  slug: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  serviceName: string;
  serviceType: string;
  wizardService: string;
  primaryCtaLabel: string;
  h1: string;
  subtitle: string;
  whatsappText: string;
  timelineLabel: string;
  govtFeeSummary: string;
  highlights: string[];
  documentsRequired: { title: string; items: string[] }[];
  processSteps: { step: string; title: string; detail: string }[];
  relatedLinks: { label: string; href: string }[];
  faqs: ServicePillarFaq[];
}

export const SERVICE_PILLARS: Record<string, ServicePillarData> = {
  "tatkaal-passport-assistance": {
    slug: "tatkaal-passport-assistance",
    breadcrumbLabel: "Tatkaal Passport Assistance",
    seoTitle: "Tatkaal Passport Assistance India | Document Pre-Check",
    seoDescription:
      "Online Tatkaal passport guidance across India. Pre-check 3-of-13 documents, avoid PSK holds & prepare error-free files. Govt fees separate.",
    serviceName: "Tatkaal Passport Assistance India",
    serviceType: "Urgent Tatkaal Passport Documentation Consultancy",
    wizardService: "Tatkaal Passport",
    primaryCtaLabel: "Check Tatkaal Eligibility",
    h1: "Tatkaal Passport Assistance Across India",
    subtitle:
      "Online 3-of-13 document pre-verification, error-free form preparation, and RPO slot guidance across all 36 states & UTs—so your urgent PSK visit clears on the first attempt.",
    whatsappText:
      "Hi, I need Pan-India online assistance for a Tatkaal passport application.",
    timelineLabel: "MEA Post-PSK Dispatch: Typically 1–3 working days*",
    govtFeeSummary: "₹5,000 (36 pages) or ₹6,000 (60 pages) for adults on passportindia.gov.in (G.S.R. 516(E) w.e.f. 1 July 2026); consultancy fee separate.",
    highlights: [
      "100% online document audit over WhatsApp before you book a slot",
      "Strict 3-of-13 identity & address proof matching check",
      "Support across all 37 RPOs and 500+ PSK/POPSK centers in India",
      "Clear screening for Tatkaal disqualifiers (name changes, damaged books)",
    ],
    documentsRequired: [
      {
        title: "Tatkaal Identity & Address Set (3-of-13 Rule)",
        items: [
          "Aadhaar Card / e-Aadhaar (with active mobile number)",
          "PAN Card or Voter ID (EPIC)",
          "Scheduled Bank / Post Office Passbook with attested photo",
          "Driving Licence, Ration Card, or Student ID (for eligible categories)",
        ],
      },
      {
        title: "Birth & Non-ECR Eligibility",
        items: [
          "10th Class / Matriculation Certificate (for Non-ECR & DOB)",
          "Digital CRVS Birth Certificate (for applicants born on/after 26 Jan 1989 if no 10th cert)",
          "Old Passport (original + self-attested copies) for Tatkaal Re-issue",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Digital 3-of-13 Eligibility Check",
        detail:
          "Share document scans via WhatsApp or our intake wizard. We verify exact spelling, father/spouse names, and DOB alignment across every ID.",
      },
      {
        step: "02",
        title: "Error-Free Online Form & Annexures",
        detail:
          "We prepare your Passport Seva application details and any required Annexures (such as Annexure D for minors or Annexure J for spouse).",
      },
      {
        step: "03",
        title: "PSK Slot Guidance & Biometrics",
        detail:
          "We guide you on RPO slot release windows so you attend your local PSK/POPSK with a counter-ready file. Post-issuance police verification follows MEA rules.",
      },
    ],
    relatedLinks: [
      { label: "Passport Fees India (Tatkaal Table)", href: "/passport-fees-india" },
      { label: "Passport Document Checklist", href: "/passport-document-checklist" },
      { label: "Passport Annexures (C–J)", href: "/passport-annexures" },
      { label: "Police Verification Guide", href: "/passport-police-verification-guide" },
    ],
    faqs: [
      {
        q: "How fast is a Tatkaal passport dispatched in India?",
        a: "Under MEA guidelines, eligible Tatkaal applications are typically dispatched within 1 to 3 working days after successful biometric submission at the PSK/POPSK, subject to document clearance and post-issuance police verification.",
      },
      {
        q: "Can a private consultant guarantee an earlier Tatkaal slot or bypass PSK?",
        a: "No. No private agency has a special government quota or can bypass biometric attendance at a PSK/POPSK. Our role is preventing document holds and guiding accurate, timely slot booking on the official portal.",
      },
      {
        q: "Which cases are not eligible for Tatkaal in India?",
        a: "Major name or surname changes, severely damaged passports, adoption/single-parent complexities requiring special scrutiny, or prior adverse police reports generally require Normal processing.",
      },
    ],
  },
  "passport-renewal-india": {
    slug: "passport-renewal-india",
    breadcrumbLabel: "Passport Renewal India",
    seoTitle: "Passport Renewal Assistance India | Online Re-Issue Help",
    seoDescription:
      "Online Indian passport renewal & re-issue assistance across all states. Expired booklets, exhausted pages, address & spouse updates.",
    serviceName: "Passport Renewal & Re-Issue Assistance India",
    serviceType: "Indian Passport Renewal & Re-issue Consultancy",
    wizardService: "Passport Renewal",
    primaryCtaLabel: "Start Renewal Check",
    h1: "Online Passport Renewal & Re-Issue Assistance Across India",
    subtitle:
      "Renew expired booklets, replace exhausted pages, or update your address, photo, or spouse name—with Pan-India online form filing and PSK/POPSK guidance.",
    whatsappText:
      "Hi, I need Pan-India online assistance for Passport Renewal / Re-issue.",
    timelineLabel: "Standard / Tatkaal options available across all Indian RPOs",
    govtFeeSummary: "₹2,500 Normal (36p) / ₹3,500 Normal (60p); Tatkaal +₹2,500 extra on passportindia.gov.in (G.S.R. 516(E) w.e.f. 1 July 2026).",
    highlights: [
      "Covers expired passports, <1 year remaining validity, and full pages",
      "Smooth address change, ECNR upgrade, and spouse name addition (Annexure J)",
      "Pre-checks old vs. new particulars to avoid RPO discrepancy holds",
      "Available remotely in every Indian city and district",
    ],
    documentsRequired: [
      {
        title: "Core Re-Issue Documents",
        items: [
          "Original Old Passport",
          "Self-attested copies of first 2 pages and last 2 pages",
          "Self-attested copy of Observation / ECNR page (if any)",
        ],
      },
      {
        title: "If Updating Particulars or Address",
        items: [
          "Present Address Proof (Aadhaar, Voter ID, Registered Rent Agreement, Utility Bill, or Bank Passbook)",
          "Marriage Certificate or Annexure J (for Spouse Name addition)",
          "10th / Degree Certificate (for ECNR upgrade if previously ECR)",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Old Passport & Change Audit",
        detail:
          "We inspect your old passport details against your current Aadhaar and supporting proofs to flag any name, address, or ECNR updates needed.",
      },
      {
        step: "02",
        title: "Re-Issue Form & Booklet Choice",
        detail:
          "We help file your Re-issue category accurately (36-page standard or 60-page jumbo booklet) and prepare required Annexures.",
      },
      {
        step: "03",
        title: "Local PSK Biometrics & Tracking",
        detail:
          "Attend your nearest PSK/POPSK with the verified file. Your old passport is cancelled and returned along with your newly issued passport.",
      },
    ],
    relatedLinks: [
      { label: "Annexure J Spouse Declaration", href: "/passport-annexure-j" },
      { label: "Passport Fees (36p vs 60p)", href: "/passport-fees-india" },
      { label: "Tatkaal Passport Assistance", href: "/tatkaal-passport-assistance" },
      { label: "Mumbai Passport Agent", href: "/passport-agent-mumbai" },
    ],
    faqs: [
      {
        q: "How early can I renew my Indian passport before expiry?",
        a: "You can apply for passport re-issue up to 1 year (12 months) before its expiry date, or anytime after it has expired, or whenever blank visa pages are exhausted.",
      },
      {
        q: "Is police verification always required for passport renewal?",
        a: "If your renewal has no change in address or personal particulars and your previous verification was clear, RPOs often process it on a no-PV or post-PV basis depending on passport expiry age. Address changes trigger fresh verification.",
      },
      {
        q: "Do I lose valid visas in my old passport after renewal?",
        a: "No. Your old passport is stamped 'Cancelled' and returned to you at the PSK; any valid visas inside it generally remain usable alongside your new passport (always verify airline/embassy rules).",
      },
    ],
  },
  "fresh-passport-india": {
    slug: "fresh-passport-india",
    breadcrumbLabel: "Fresh Passport India",
    seoTitle: "Fresh Passport Online Assistance India | Document Check",
    seoDescription:
      "First-time Indian passport assistance across all states. Adult & minor document verification, ECNR check & PSK slot support.",
    serviceName: "Fresh Passport Application Assistance India",
    serviceType: "First-Time Passport Documentation Consultancy",
    wizardService: "Fresh Passport",
    primaryCtaLabel: "Check Fresh Passport Docs",
    h1: "Fresh / New Passport Application Assistance Across India",
    subtitle:
      "Applying for your first Indian passport? Get 100% online document verification, ECR/Non-ECR assessment, and step-by-step PSK/POPSK appointment guidance.",
    whatsappText:
      "Hi, I need Pan-India online assistance for a Fresh Indian passport.",
    timelineLabel: "Normal or Tatkaal pathways across all 37 RPOs",
    govtFeeSummary: "₹2,500 Adult (36p) / ₹1,750 Minor (<18 yrs) on passportindia.gov.in (G.S.R. 516(E) w.e.f. 1 July 2026); consultancy fee separate.",
    highlights: [
      "Verifies exact match between Aadhaar, Birth Certificate & 10th Marksheet",
      "Prevents accidental ECR stamping by verifying Non-ECR eligibility",
      "Includes minor (<18 yrs) Annexure D & single-parent Annexure C guidance",
      "Clear pre-PSV police verification readiness checklist",
    ],
    documentsRequired: [
      {
        title: "Adult Fresh Applicant",
        items: [
          "Proof of Present Address (Aadhaar, Utility Bill <3 months, Registered Rent Agreement, or Bank Passbook)",
          "Proof of Date of Birth (Birth Certificate or 10th Marksheet/Certificate)",
          "10th / Higher Education Certificate for Non-ECR category",
        ],
      },
      {
        title: "Minor (<18 Years) Fresh Applicant",
        items: [
          "Municipal/CRVS Digital Birth Certificate",
          "Annexure D signed by both parents (or Annexure C where applicable)",
          "Parents' Passports / Aadhaar copies & current address proof",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Identity, DOB & ECNR Check",
        detail:
          "We cross-check every character of your name, parents' names, and DOB across your Aadhaar, PAN, and educational certificates.",
      },
      {
        step: "02",
        title: "Accurate Portal Data Preparation",
        detail:
          "We prepare your Passport Seva form fields, address history (past 12 months), and minor/employee declarations accurately.",
      },
      {
        step: "03",
        title: "PSK Biometrics & Police Verification",
        detail:
          "Visit your local PSK/POPSK with originals and follow our pre-PV checklist so your local police station clears your file smoothly.",
      },
    ],
    relatedLinks: [
      { label: "Passport Document Checklist", href: "/passport-document-checklist" },
      { label: "Police Verification Guide", href: "/passport-police-verification-guide" },
      { label: "Passport Fees India", href: "/passport-fees-india" },
      { label: "Bangalore Passport Agent", href: "/passport-agent-bangalore" },
    ],
    faqs: [
      {
        q: "What is ECR vs Non-ECR (ECNR) on a fresh Indian passport?",
        a: "Applicants who have passed Class 10 (matriculation) or higher qualify for Non-ECR status, allowing smooth international employment travel without emigration clearance.",
      },
      {
        q: "Can students living in another city apply using hostel or PG proof?",
        a: "Students studying away from home can apply at their current city using a bonafide student certificate from their recognized college/university along with hostel/rent proof, or apply at their permanent address.",
      },
      {
        q: "Is Aadhaar mandatory for a fresh passport in India?",
        a: "While Aadhaar is the most widely used address and ID proof, Passport Seva also accepts Voter ID, Driving Licence, bank passbooks, and utility bills as prescribed by MEA.",
      },
    ],
  },
  "lost-damaged-passport-india": {
    slug: "lost-damaged-passport-india",
    breadcrumbLabel: "Lost or Damaged Passport",
    seoTitle: "Lost or Damaged Passport Reissue India | Annexure F Help",
    seoDescription:
      "Assistance for lost, stolen, or damaged Indian passports across India. Police FIR checklist, Annexure F drafting & PSK re-issue guide.",
    serviceName: "Lost & Damaged Passport Reissue Assistance India",
    serviceType: "Lost / Stolen / Damaged Passport Consultancy",
    wizardService: "Lost/Damaged Passport",
    primaryCtaLabel: "Get Lost Passport Checklist",
    h1: "Lost, Stolen & Damaged Passport Assistance Across India",
    subtitle:
      "Replace a lost, stolen, or water-damaged Indian passport without guesswork. Complete online help with Police FIR requirements, Annexure F drafting, and PSK re-issue filing.",
    whatsappText:
      "Hi, I need Pan-India assistance for a Lost or Damaged Indian passport.",
    timelineLabel: "Re-issue under Lost / Damaged category (Normal recommended)",
    govtFeeSummary: "₹5,000 (36p) / ₹6,000 (60p) statutory fee for lost/damaged re-issue (Tatkaal: Not considered) on passportindia.gov.in (G.S.R. 516(E) w.e.f. 1 July 2026).",
    highlights: [
      "Exact Police FIR / Lost Article Report format review before PSK visit",
      "Custom Annexure F declaration drafting explaining loss or damage",
      "Clarifies whether Tatkaal is permitted (damaged-beyond-recognition is Normal only)",
      "Guidance on active visa retrieval or embassy reporting if lost",
    ],
    documentsRequired: [
      {
        title: "For Lost or Stolen Passports",
        items: [
          "Original Police FIR or Official Lost Document Report (mentioning passport number if known)",
          "Completed & signed Annexure F (Circumstances of Loss/Damage)",
          "Old passport copy (if available) + Identity & Present Address Proof",
        ],
      },
      {
        title: "For Damaged Passports",
        items: [
          "Original Damaged Passport Booklet",
          "Completed & signed Annexure F explaining how damage occurred",
          "Fresh Identity, DOB & Address Proofs (if booklet details are smudged/illegible)",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Loss / Damage Severity Review",
        detail:
          "We assess whether your booklet is minorly damaged or illegible, and confirm whether Normal or Tatkaal re-issue is permitted under MEA rules.",
      },
      {
        step: "02",
        title: "FIR & Annexure F Preparation",
        detail:
          "We verify your local/online Police Lost Report details and draft a clear, compliant Annexure F affidavit.",
      },
      {
        step: "03",
        title: "PSK Re-Issue Counter Submission",
        detail:
          "Attend your local PSK/POPSK with the FIR, Annexure F, and original IDs so the RPO issues a replacement passport cleanly.",
      },
    ],
    relatedLinks: [
      { label: "All Passport Annexures (C–J)", href: "/passport-annexures" },
      { label: "Passport Fees (Lost/Damaged)", href: "/passport-fees-india" },
      { label: "Passport Renewal India", href: "/passport-renewal-india" },
      { label: "Delhi Passport Agent", href: "/passport-agent-delhi" },
    ],
    faqs: [
      {
        q: "Can I apply under Tatkaal if my passport is lost or badly damaged?",
        a: "If a passport is damaged beyond recognition, Tatkaal is generally not allowed. For lost passports, eligibility depends on prior passport records and RPO discretion—Normal processing is commonly advised.",
      },
      {
        q: "What if I don't remember my lost passport number?",
        a: "You can check old flight emails, visa stamps, or bank/travel records, or file your police lost report and seek file-number retrieval through your jurisdictional RPO.",
      },
      {
        q: "Do minorly torn covers or water stains require a replacement passport?",
        a: "Yes. Airlines and immigration counters frequently deny boarding for torn laminated bio-pages, loose stitching, or water-damaged machine-readable zones (MRZ).",
      },
    ],
  },
  "police-clearance-certificate-pcc": {
    slug: "police-clearance-certificate-pcc",
    breadcrumbLabel: "Police Clearance (PCC)",
    seoTitle: "Passport PCC Assistance India | Work, PR & Immigration",
    seoDescription:
      "Online assistance for Passport Seva Police Clearance Certificate (PCC) across India for Canada PR, UAE, UK, Australia & Europe visas.",
    serviceName: "Police Clearance Certificate (PCC) Assistance India",
    serviceType: "MEA Passport Seva PCC Consultancy",
    wizardService: "PCC (Police Clearance)",
    primaryCtaLabel: "Start PCC Assistance",
    h1: "Police Clearance Certificate (PCC) Assistance Across India",
    subtitle:
      "Need an official MEA Police Clearance Certificate for Canada PR, Australia/UK migration, or Gulf work permits? Get online PCC filing, document verification, and PSK slot guidance anywhere in India.",
    whatsappText:
      "Hi, I need Pan-India assistance for a Passport Seva Police Clearance Certificate (PCC).",
    timelineLabel: "Depends on clear Police Verification status & local PSK slot",
    govtFeeSummary: "₹750 statutory Passport Seva PCC fee on passportindia.gov.in (G.S.R. 516(E) w.e.f. 1 July 2026); consultancy fee separate.",
    highlights: [
      "Supports Canada Express Entry, Australia PR, UK Skilled Worker & UAE employment PCC",
      "Pre-checks passport address vs. current residential address to avoid PCC delays",
      "Covers both PSK and POPSK PCC appointment jurisdictions across India",
      "Available alongside MEA Apostille for Hague countries",
    ],
    documentsRequired: [
      {
        title: "Standard PCC Documents",
        items: [
          "Original Valid Indian Passport + self-attested copies of first 2 and last 2 pages",
          "Present Residential Address Proof (if different from passport address)",
          "Employment contract / Visa letter / Immigration invitation (if applicable for country selection)",
        ],
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Destination & Address Check",
        detail:
          "We verify the exact destination country format required and check whether your current address matches your passport.",
      },
      {
        step: "02",
        title: "PCC Form & Slot Guidance",
        detail:
          "We prepare your Passport Seva PCC application accurately and guide appointment booking at your nearest PSK or POPSK.",
      },
      {
        step: "03",
        title: "PSK Clearance & Police Verification",
        detail:
          "Depending on your prior passport PV status, PCC is issued either at the PSK counter or following fresh local police verification.",
      },
    ],
    relatedLinks: [
      { label: "MEA Apostille Services India", href: "/apostille-services-india" },
      { label: "Police Verification Guide", href: "/passport-police-verification-guide" },
      { label: "Passport Fees India", href: "/passport-fees-india" },
      { label: "Hyderabad Passport Agent", href: "/passport-agent-hyderabad" },
    ],
    faqs: [
      {
        q: "How long is an Indian PCC valid for immigration?",
        a: "Most immigration authorities (such as IRCC Canada or Australia Home Affairs) treat a PCC as valid for 6 months from the date of issue, provided you have not returned to live long-term after issuance.",
      },
      {
        q: "Can I get a PCC at the PSK on the same day?",
        a: "If your current passport was issued recently with a clear police verification and your residential address has not changed, PSKs often issue PCC quickly; if address changed or PV is older, fresh police verification is triggered.",
      },
      {
        q: "What is the difference between a local Police Station PCC and a Passport Seva PCC?",
        a: "For foreign embassies, PR, and work visas, authorities specifically require an official MEA-issued PCC from a Passport Seva Kendra (PSK), not just a local municipal character certificate.",
      },
    ],
  },
};
