export interface AnnexureSummaryItem {
  code: string;
  title: string;
  category: "Marriage & Spouse" | "Minor Passports" | "Lost & Damage" | "Govt / PSU Employees" | "General Declaration";
  usedFor: string;
  requiredBy: string;
  keyRequirement: string;
  href?: string;
}

export const ANNEXURES_CATALOG: AnnexureSummaryItem[] = [
  {
    code: "Annexure A",
    title: "Identity Certificate — Serving Government / PSU / Statutory Employees",
    category: "Govt / PSU Employees",
    usedFor:
      "Allows serving Central/State Government, PSU, and statutory body employees (plus their spouses and minor children up to 18 years) to obtain a passport with No Police Verification (No PV).",
    requiredBy:
      "Serving Central/State Government, PSU, and statutory body employees, along with spouse and dependent children up to 18 years",
    keyRequirement:
      "Issued on original official employer stationery in DUPLICATE, signed and stamped by an authorised officer with half-stamp/signature across the photo.",
    href: "/annexure-a-identity-certificate-assistance",
  },
  {
    code: "Annexure J",
    title: "Joint Declaration in Lieu of Marriage Certificate",
    category: "Marriage & Spouse",
    usedFor:
      "Adding a spouse's name or updating a post-marriage surname in an Indian passport when a formal registered marriage certificate is not yet available.",
    requiredBy: "Married applicants (signed jointly by both husband and wife)",
    keyRequirement:
      "Latest joint photograph affixed and self-attested across the photo by both spouses + Aadhaar/Voter ID/Passport numbers of both.",
    href: "/passport-annexure-j",
  },
  {
    code: "Annexure C",
    title: "Single Parent / Non-Consenting Parent Declaration",
    category: "Minor Passports",
    usedFor:
      "Applying for a minor child's passport when one parent has not given consent, cannot be contacted, or the applicant is a single parent.",
    requiredBy: "Single parent or legal guardian of a minor (<18 years)",
    keyRequirement:
      "Plain-paper declaration stating the exact reason why the other parent's consent cannot be obtained (custody order/separation/desertion).",
  },
  {
    code: "Annexure D",
    title: "Parental / Guardian Consent Declaration for Minor",
    category: "Minor Passports",
    usedFor:
      "Standard joint declaration submitted by both parents (or legal guardian) authorizing issuance of a passport to a child under 18 years.",
    requiredBy: "Both parents or legal guardian of minor applicants",
    keyRequirement:
      "Signed by both parents on plain paper along with copies of both parents' passports or valid photo IDs.",
  },
  {
    code: "Annexure E",
    title: "Standard Self-Declaration Affidavit (Identity & Citizenship)",
    category: "General Declaration",
    usedFor:
      "General declaration affirming Indian citizenship, accuracy of personal particulars, absence of pending criminal cases, and prior passport history.",
    requiredBy: "Applicants under Tatkaal, Post-PV, or specific re-issue/name-change cases",
    keyRequirement:
      "Executed on plain paper (or stamp paper where specifically requested by RPO for major name changes) with full permanent & current addresses.",
  },
  {
    code: "Annexure F",
    title: "Affidavit for Lost or Damaged Passport",
    category: "Lost & Damage",
    usedFor:
      "Mandatory declaration explaining how, when, and where a previous Indian passport was lost, stolen, or damaged beyond recognition.",
    requiredBy: "Applicants seeking re-issue in lieu of a lost, stolen, or damaged passport",
    keyRequirement:
      "Paired with a copy of the official Police FIR / e-Lost Report (DDR) and prior passport number/issue details if available.",
  },
  {
    code: "Annexure G",
    title: "No Objection Certificate (NOC) for Govt / PSU Staff",
    category: "Govt / PSU Employees",
    usedFor:
      "Official departmental clearance confirming the employer has no objection to the employee holding a passport and traveling abroad.",
    requiredBy: "Central/State Government, PSU, and Statutory Body employees",
    keyRequirement:
      "Issued on official department letterhead and signed & stamped by the Head of Office / Authorized Cadre Controlling Authority.",
  },
  {
    code: "Annexure H",
    title: "Prior Intimation (PI) Letter by Govt / PSU Employee",
    category: "Govt / PSU Employees",
    usedFor:
      "Formal advance intimation submitted by a government or PSU employee to their administrative office before submitting a passport application.",
    requiredBy: "Serving Government / PSU employees applying without full NOC (where permitted)",
    keyRequirement:
      "Copy acknowledged by the employee's controlling office; police verification is typically routed via employer/departmental rules.",
  },
  {
    code: "Annexure I",
    title: "Declaration of Applicant Parent(s) — Child Born Through Surrogacy",
    category: "Minor Passports",
    usedFor:
      "Mandatory declaration by genetic/intending Indian parent(s) applying for a minor passport for a child born through surrogacy.",
    requiredBy:
      "Genetic/intending Indian parent(s) applying for a minor passport for a child born via surrogacy in India (with Annexure D)",
    keyRequirement:
      "Printed on plain paper (no stamp paper or notary required) confirming genetic parentage, exclusive physical custody since birth, and legal indemnification.",
    href: "/annexure-i-surrogacy-declaration",
  },
];

export const ANNEXURE_J_DATA = {
  whoNeedsIt: [
    "Applicants applying for a fresh passport or re-issue who want their spouse's name endorsed on the passport without a formal Marriage Registration Certificate.",
    "Married applicants updating their surname after marriage where a Gazette or marriage certificate has not yet been issued (when paired with supporting ID consistency).",
    "Couples married years ago whose marriage was solemnized socially/religiously without municipal registration and who need an immediate Tatkaal or Normal passport update.",
    "Applicants whose spouse already holds an Indian passport and wants matching spouse particulars reflected cleanly across both booklets.",
  ],
  supportingDocs: [
    {
      title: "Latest Joint Photograph",
      detail: "One recent color photograph showing both husband and wife together, affixed neatly in the designated box on Annexure J.",
    },
    {
      title: "Applicant's Photo ID & Address Proof",
      detail: "Aadhaar Card, Voter ID, Driving License, or existing Passport showing current residential address.",
    },
    {
      title: "Spouse's Identity & Address Proof",
      detail: "Spouse's Aadhaar Card, Voter ID, PAN Card, or existing Indian Passport (for exact name and spelling matching).",
    },
    {
      title: "Existing Passport (for Re-issue)",
      detail: "Original passport booklet + self-attested copies of first 2 and last 2 pages if applying for spouse name endorsement/renewal.",
    },
  ],
  fillingSteps: [
    {
      step: 1,
      title: "Match Names Character-for-Character",
      desc: "Write both spouses' full names exactly as printed on Aadhaar and existing passports. Never abbreviate middle names or switch surname order.",
    },
    {
      step: 2,
      title: "Enter Marriage Date, Place & Joint Address",
      desc: "Mention the exact date and city/place of marriage along with the current residential address where both spouses reside.",
    },
    {
      step: 3,
      title: "Affix & Cross-Sign the Joint Photograph",
      desc: "Paste the joint photo cleanly in the box. Both husband and wife must sign across the edge of the photograph so part of each signature extends onto the paper.",
    },
    {
      step: 4,
      title: "Add ID Numbers & Dual Signatures",
      desc: "Record Aadhaar / Voter ID / Passport numbers for both spouses, add the date & place, and sign at the bottom declaration lines before your PSK appointment.",
    },
  ],
  rejectionMistakes: [
    "Uploading separate passport-size photos glued side-by-side instead of a single genuine joint photograph of both spouses together.",
    "Only one spouse signing across the joint photograph (both husband and wife must cross-sign across the photo and paper).",
    "Spelling mismatch between the spouse name written on Annexure J, the online Passport Seva form, and the spouse's Aadhaar/Passport.",
    "Using outdated or pre-marriage maiden address without aligning supporting proofs for the current marital residence.",
  ],
  interactiveChecklist: [
    { id: "joint-photo", label: "We have a recent joint color photograph of both husband and wife together" },
    { id: "cross-sign", label: "Both spouses have cross-signed partly on the photo and partly on the Annexure J page" },
    { id: "id-match", label: "Both spouses' spellings match their Aadhaar / Voter ID / existing Passports exactly" },
    { id: "bottom-sign", label: "Both spouses have signed the bottom declaration with date, place, and ID numbers" },
    { id: "form-sync", label: "Marital status and spouse name entered in the online Passport Seva form match Annexure J" },
  ],
  faqs: [
    {
      q: "Is notary or stamp paper required for Annexure J?",
      a: "No. Under Passport Seva guidelines, Annexure J is a self-attested joint declaration printed on plain white A4 paper and does not require non-judicial stamp paper or a notary stamp unless your RPO specifically requests an additional affidavit for a complex name dispute.",
    },
    {
      q: "Can I use Annexure J for a Tatkaal passport to add my spouse's name?",
      a: "Yes, provided you also satisfy the 3-of-13 Tatkaal document rule in your own name and your spouse's IDs have zero spelling discrepancies.",
    },
    {
      q: "What if my spouse is currently abroad and cannot physically sign Annexure J?",
      a: "If one spouse is overseas, they can sign and scan/courier the declaration alongside self-attested passport copies, or an embassy-attested declaration / registered marriage certificate may be advised depending on your RPO counter requirements.",
    },
    {
      q: "Does Annexure J work if I also want to change my surname after marriage?",
      a: "Yes, for women adopting their husband's surname after marriage, Annexure J paired with updated Aadhaar/ID proofs is commonly accepted—though if first/middle names are altered significantly, a Gazette notification may also be needed.",
    },
  ],
};

export const APOSTILLE_DATA = {
  documentCategories: [
    {
      id: "personal",
      title: "Personal Documents",
      route: "Home Dept / GAD or SDM → MEA Apostille",
      timeline: "3–7 Working Days",
      items: [
        "Birth Certificate (Municipal / Registrar)",
        "Marriage Certificate",
        "Police Clearance Certificate (PCC)",
        "Single Status / Bachelorhood Certificate",
        "Affidavits & Personal Power of Attorney",
      ],
      note: "Used for family visas, PR, overseas marriage registration, and dependant residency across Hague Convention nations.",
    },
    {
      id: "educational",
      title: "Educational Documents",
      route: "State HRD / SDM (or e-Sanad) → MEA Apostille",
      timeline: "4–10 Working Days (SDM) / 10–20 Days (State HRD)",
      items: [
        "University Degree Certificates (B.Tech, MBA, MBBS, etc.)",
        "Diploma & Provisional Certificates",
        "Consolidated & Semester Marksheets",
        "School Leaving / Bonafide / Transcripts",
      ],
      note: "Required for foreign university admissions, work permits, Blue Card / Skilled Worker visas, and degree equivalency abroad.",
    },
    {
      id: "commercial",
      title: "Commercial Documents",
      route: "Chamber of Commerce → MEA Apostille",
      timeline: "3–6 Working Days",
      items: [
        "Company Power of Attorney & Board Resolutions",
        "Certificate of Incorporation, MOA & AOA",
        "Commercial Invoices & Export Certificates",
        "Agency Agreements & Free Sale Certificates",
      ],
      note: "Mandatory for opening foreign subsidiaries, international tenders, cross-border banking, and export compliance.",
    },
  ],
  steps: [
    {
      step: 1,
      title: "Document Audit & Translation Check",
      duration: "Same Day",
      desc: "We inspect original seals, signatures, lamination (lamination must be safely removed before stamping), and confirm whether your destination country requires a Hague Apostille or Embassy Attestation.",
    },
    {
      step: 2,
      title: "State / SDM / Chamber Pre-Authentication",
      duration: "2–7 Days",
      desc: "Documents are routed through the right pre-authentication channel: State HRD or SDM for education, Home Dept/SDM for personal, or Chamber of Commerce for commercial records.",
    },
    {
      step: 3,
      title: "MEA Apostille Sticker & QR Legalization",
      duration: "1–3 Days",
      desc: "The Ministry of External Affairs (MEA) affixes the official square computer-generated Apostille sticker with a unique QR code verifiable worldwide.",
    },
    {
      step: 4,
      title: "Insured Pickup & Pan-India Doorstep Delivery",
      duration: "1–2 Days",
      desc: "Tracked, tamper-evident courier delivery back to your address anywhere in India (or walk-in collection from our Sonipat / Delhi NCR desk).",
    },
  ],
  faqs: [
    {
      q: "What is the difference between an MEA Apostille and Embassy Attestation?",
      a: "An MEA Apostille is valid across all 120+ Hague Convention member countries (such as USA, UK, Germany, France, Italy, Australia, Japan, Netherlands) and needs no extra embassy stamp. Non-Hague countries (such as UAE, Saudi Arabia, Qatar, Kuwait) require Embassy/Consular Attestation after MEA authentication.",
    },
    {
      q: "Is State HRD attestation mandatory, or is SDM attestation accepted?",
      a: "For most Hague countries, MEA accepts SDM (Sub-Divisional Magistrate) pre-authentication before applying the Apostille sticker, which takes 3–7 working days. However, certain European countries or specific universities/medical boards explicitly mandate State HRD verification—we confirm the exact requirement for your destination country upfront.",
    },
    {
      q: "Can laminated degrees or birth certificates be apostilled?",
      a: "No. The MEA and State HRD stamp directly onto the back of the original certificate, so plastic lamination must be carefully peeled off without damaging original signatures or QR codes before submission.",
    },
    {
      q: "Do I need to visit Delhi personally for MEA Apostille?",
      a: "No. Individuals cannot submit directly at MEA CPV counters without authorized channels. We manage pickup, state/SDM/Chamber routing, MEA submission, and insured return delivery across India.",
    },
  ],
};

export interface FeeRow {
  category: string;
  bookletOrScope: string;
  normalFee: string;
  tatkaalFee: string;
  notes: string;
}

export const PASSPORT_FEES_INDIA: FeeRow[] = [
  {
    category: "Adult (18+ Years) — Fresh / Re-issue",
    bookletOrScope: "36 Pages · 10-Year Validity",
    normalFee: "₹2,500",
    tatkaalFee: "₹5,000 (incl. ₹2,500 Tatkaal surcharge)",
    notes: "Standard booklet for most travelers; re-issue applies for expiry, pages exhausted, or particulars change.",
  },
  {
    category: "Adult (18+ Years) — Jumbo Booklet",
    bookletOrScope: "60 Pages · 10-Year Validity",
    normalFee: "₹3,500",
    tatkaalFee: "₹6,000 (incl. ₹2,500 Tatkaal surcharge)",
    notes: "Recommended for frequent international business travelers, crew, or long-term visa stampings.",
  },
  {
    category: "Minor (<15 Years or 15–18 Till 18th Birthday)",
    bookletOrScope: "36 Pages · 5-Year or Up to Age 18",
    normalFee: "₹1,750",
    tatkaalFee: "₹4,250 (incl. ₹2,500 Tatkaal surcharge)",
    notes: "Requires Annexure D parental consent declaration and Municipal Birth Certificate.",
  },
  {
    category: "Minor (15–18 Years Opting for 10-Year Validity)",
    bookletOrScope: "36 Pages / 60 Pages · 10-Year Validity",
    normalFee: "₹2,500 (36p) / ₹3,500 (60p)",
    tatkaalFee: "₹5,000 (36p) / ₹6,000 (60p)",
    notes: "Optional full 10-year validity passport available for minors aged 15 to 18.",
  },
  {
    category: "Fresh Minor (≤8 Years, 10% Rebate)",
    bookletOrScope: "36 Pages · 5-Year Validity",
    normalFee: "₹1,575",
    tatkaalFee: "₹4,250 (Normal rebate applies)",
    notes: "10% statutory fee rebate for fresh minor applications aged 8 years or younger under G.S.R. 516(E).",
  },
  {
    category: "Senior Citizen (60+, Fresh 36p, 10% Rebate)",
    bookletOrScope: "36 Pages · 10-Year Validity",
    normalFee: "₹2,250",
    tatkaalFee: "₹5,000 (Normal rebate applies)",
    notes: "10% statutory fee rebate for fresh 36-page applications by citizens aged 60+ under G.S.R. 516(E).",
  },
  {
    category: "Lost / Damaged / Stolen Replacement (Adult)",
    bookletOrScope: "36 Pages / 60 Pages · 10-Year Validity",
    normalFee: "₹5,000 (36p) / ₹6,000 (60p)",
    tatkaalFee: "Tatkaal: Not considered",
    notes: "Requires Police FIR / DDR and Annexure F affidavit explaining loss or damage.",
  },
  {
    category: "Lost / Damaged Replacement (Minor)",
    bookletOrScope: "36 Pages · 5-Year Validity",
    normalFee: "₹4,250",
    tatkaalFee: "Tatkaal: Not considered",
    notes: "Minor lost/damaged replacement requires Police FIR / DDR, Annexure F, and Annexure D.",
  },
  {
    category: "Police Clearance Certificate (PCC)",
    bookletOrScope: "Single Certificate",
    normalFee: "₹750",
    tatkaalFee: "Not Applicable",
    notes: "Issued only under Normal scheme for employment visas, PR, and overseas immigration.",
  },
];

export const POLICE_VERIFICATION_DATA = {
  modes: [
    {
      title: "Pre-Police Verification (Pre-PV)",
      badge: "NORMAL STANDARD",
      whenUsed: "Most first-time Normal applications or when address/particulars require verification before printing.",
      flow: "PSK Biometrics → Electronic file sent to District SP & local Police Station → Home/Thana verification → Clear PVR uploaded → Passport printed & dispatched (~3 working days after clear report).",
    },
    {
      title: "Post-Police Verification (Post-PV)",
      badge: "TATKAAL / FAST-TRACK",
      whenUsed: "All Tatkaal applications and eligible Normal cases backed by Aadhaar + PAN + Voter ID + Annexure E.",
      flow: "PSK Biometrics → Passport printed & dispatched first (typically 1–3 working days) → Local Police Verification conducted afterward at your residence.",
    },
    {
      title: "No Police Verification",
      badge: "EXEMPT CATEGORIES",
      whenUsed: "Certain timely renewals with no address/particular changes, eligible minors with both parents' valid passports, or Govt/Diplomatic categories.",
      flow: "PSK Counter Clearance → Direct printing & dispatch without a police station visit.",
    },
  ],
  visitChecklist: [
    "Original Aadhaar Card, Voter ID / Utility Bill / Registered Rent Agreement matching the exact form address",
    "Original 10th Marksheet / Birth Certificate & PAN Card (for DOB and ECNR verification)",
    "Original old passport (for re-issue/renewal) + PSK Acknowledgment Receipt",
    "Two local neighbor witnesses residing in your building/street with copies of their Aadhaar/IDs and phone numbers",
    "Exact residence duration details (if residing at the current address for less than 1 year, keep prior address proofs ready)",
  ],
  trackingSteps: [
    {
      step: 1,
      title: "Locate Your 15-Character File Number / ARN",
      desc: "Check your PSK counter acknowledgment receipt or SMS from Passport Seva (format starts with regional letters + digits, e.g., DL107... or CH206...).",
    },
    {
      step: 2,
      title: "Open Official Passport Seva Status Tracker",
      desc: "Visit passportindia.gov.in and select 'Track Application Status' from the homepage.",
    },
    {
      step: 3,
      title: "Enter File Number & Date of Birth",
      desc: "Choose application type 'Passport/PCC/IC/GEP', enter the 15-character File Number and DOB in DD/MM/YYYY format.",
    },
    {
      step: 4,
      title: "Read Status & Resolve Holds Promptly",
      desc: "Statuses progress from 'Police Verification has been initiated' → 'Clear PVR submitted' → 'Passport Printed' → 'Dispatched via India Post'. If marked 'Adverse' or 'Pending', contact your RPO / our desk immediately.",
    },
  ],
  faqs: [
    {
      q: "What happens if I am not at home when the police officer calls or visits?",
      a: "Police officers usually call your registered mobile number before visiting or invite you to the local Police Station / Passport Cell with originals. Never ignore unknown calls while your PV is active, and coordinate promptly so your file isn't returned as 'Applicant Not Available'.",
    },
    {
      q: "I recently moved to a rented flat (<1 year). Will my police verification pass?",
      a: "Yes, provided you declare ALL addresses where you stayed during the past 1 full calendar year on your application form and have a Registered Rent Agreement / utility proof for each.",
    },
    {
      q: "Do I have to pay any official fee to the police constable during verification?",
      a: "No. Passport police verification carries zero official cash fee—all statutory charges are paid solely through the Passport Seva portal.",
    },
  ],
};

export const CHECKLIST_GROUPS = [
  {
    id: "fresh",
    label: "Fresh Adult",
    summary: "Core identity, address, and DOB proofs for first-time adult applicants (18+ years).",
    items: [
      { name: "Present Address Proof", proofs: "Aadhaar Card, Voter ID, Electricity/Water/Gas Bill (last 1 year), Bank/Post Office Passbook with photo, or Registered Rent Agreement.", required: true },
      { name: "Date of Birth Proof", proofs: "10th Matriculation Certificate, Municipal Birth Certificate, PAN Card, or Driving License.", required: true },
      { name: "Non-ECR (ECNR) Qualification", proofs: "10th Pass Mark Sheet/Certificate, Higher Degree, or Income Tax Assessment Order (if applicable).", required: false },
    ],
  },
  {
    id: "renewal",
    label: "Renewal / Re-issue",
    summary: "Required documents for expired booklets, <1 year remaining validity, exhausted pages, or particulars update.",
    items: [
      { name: "Original Old Passport", proofs: "Original passport booklet + self-attested copies of the first 2 and last 2 pages (including observation/ECR pages).", required: true },
      { name: "Address Change Proof (if changed)", proofs: "Updated Aadhaar, utility bill, bank passbook, or registered rent agreement at the new residence.", required: false },
      { name: "Spouse / Name Change Proof (if applicable)", proofs: "Marriage Certificate or Annexure J (Joint Declaration) for spouse addition; Gazette / affidavits for name changes.", required: false },
    ],
  },
  {
    id: "minor",
    label: "Minor (<18 Yrs)",
    summary: "Documents and parental consent annexures required for children and students below 18 years.",
    items: [
      { name: "Birth Certificate", proofs: "Official Birth Certificate issued by Municipal Corporation / Registrar of Births & Deaths showing both parents' names.", required: true },
      { name: "Parents' Passports & Address Proof", proofs: "Valid/expired passports of both parents (or Aadhaar/ID if parents do not hold passports) + current address proof.", required: true },
      { name: "Annexure D (or Annexure C)", proofs: "Joint parental consent on plain paper (Annexure D), or Annexure C if single parent / non-consenting parent.", required: true },
    ],
  },
  {
    id: "tatkaal",
    label: "Tatkaal (3-of-13)",
    summary: "Any 3 matching documents from the official MEA 13-document list (with identical name, father's name, and DOB).",
    items: [
      { name: "Core Photo ID & Address", proofs: "Aadhaar Card (with VID/QR), PAN Card, Voter ID (EPIC), Driving License, or Photo Bank/Post Office Passbook.", required: true },
      { name: "Educational / Status IDs", proofs: "10th/12th/Degree Certificate, Recognized Student Photo ID, Govt/PSU Service ID, Ration Card, or Birth Certificate.", required: true },
      { name: "Character-for-Character Match", proofs: "All 3 chosen proofs must show identical spelling and DOB—even a single-letter mismatch triggers Tatkaal rejection.", required: true },
    ],
  },
  {
    id: "ecnr",
    label: "ECNR / Non-ECR",
    summary: "Documents qualifying you for Non-ECR (Emigration Check Not Required) status for overseas work & travel.",
    items: [
      { name: "10th Pass or Higher Qualification", proofs: "Class 10 (Matriculation) pass certificate or higher graduation/post-graduation degree from a recognized board/university.", required: true },
      { name: "Income Tax / Professional Proof", proofs: "Income Tax payer assessment order, recognized professional degrees (Doctor, Engineer, CA, Advocate), or age 50+ proof.", required: false },
      { name: "Minors of Non-ECR Parents", proofs: "Children under 18 automatically qualify for Non-ECR if both parents hold Non-ECR passports.", required: false },
    ],
  },
];

export const CHECKLIST_FAQS = [
  {
    q: "Is Aadhaar Card alone enough for an Indian passport application?",
    a: "Aadhaar is widely accepted as both identity and present address proof, and can count as 1 of the 3 documents under Tatkaal. However, you also need a valid Date of Birth proof (such as a 10th Certificate or Municipal Birth Certificate) and, for Non-ECR status, your 10th pass marksheet or higher degree.",
  },
  {
    q: "What if I live on rent and my Aadhaar still shows my hometown address?",
    a: "You can apply using your present rental address by submitting a Registered Rent Agreement (or updated bank passbook / utility bill / Aadhaar updated to the rental address), and you must declare all addresses where you stayed during the past 1 year.",
  },
  {
    q: "What is the 3-of-13 rule for Tatkaal passports?",
    a: "Under MEA Tatkaal guidelines, adult applicants must submit 3 acceptable documents from the official 13-document list (e.g., Aadhaar + PAN + 10th Certificate or Voter ID + Bank Passbook + Driving License) with identical name, father's name, and DOB.",
  },
];

export const ANNEXURES_HUB_FAQS = [
  {
    q: "Do all passport annexures need to be printed on non-judicial stamp paper?",
    a: "No. Most current Passport Seva declarations—including Annexure C, Annexure D, Annexure E, and Annexure J—are submitted on plain white A4 paper with self-attestation. Only specific court/name-change affidavits or special RPO directives require stamp paper or notarization.",
  },
  {
    q: "Which annexure is needed to add a spouse's name without a Marriage Certificate?",
    a: "You need Annexure J (Joint Declaration in lieu of Marriage Certificate), signed by both husband and wife with a latest joint photograph cross-signed by both spouses.",
  },
  {
    q: "Which annexure applies for a minor child's passport?",
    a: "Use Annexure D when both parents (or the legal guardian) give consent, or Annexure C when one parent has not given consent or in single-parent custody scenarios.",
  },
];

export const FEES_GUIDE_FAQS = [
  {
    q: "How much extra does a Tatkaal passport cost compared to Normal?",
    a: "Under Passport Seva fee rules, Tatkaal adds a ₹2,500 priority surcharge on top of the standard Normal booklet fee (e.g., ₹2,500 Normal + ₹2,500 Tatkaal = ₹5,000 for a 36-page adult passport).",
  },
  {
    q: "Is the Passport Seva fee refundable if my application is rejected or I miss my appointment?",
    a: "No. Statutory fees paid on the Passport Seva portal are non-refundable. However, you can reschedule an existing appointment up to the permitted limit within 1 year of fee payment—which is why pre-auditing documents before booking is critical.",
  },
  {
    q: "Do senior citizens or minors pay a different fee?",
    a: "Minors under 15 (or 15–18 opting for validity till age 18) pay ₹1,750 Normal (₹4,250 Tatkaal) for a 36-page booklet. Minors aged 15–18 who choose a full 10-year validity passport pay the adult fee structure (₹2,500 for 36p / ₹3,500 for 60p Normal).",
  },
];
