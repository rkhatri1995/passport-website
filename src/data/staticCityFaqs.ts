export interface StaticCityFaqConfig {
  slug: string;
  cityName: string;
  stateOrRegion: string;
  backHref: string;
  faqs: { q: string; a: string }[];
}

export const STATIC_CITY_FAQS: StaticCityFaqConfig[] = [
  {
    slug: "passport-agent-bangalore",
    cityName: "Bangalore",
    stateOrRegion: "Karnataka",
    backHref: "/passport-agent-bangalore",
    faqs: [
      {
        q: "How does your 100% online passport service work for Bangalore residents?",
        a: "You do not need to take leave from work or travel to an agent. Share your document photos via WhatsApp. We perform a complete pre-submission compliance audit, correct mismatches, file the online MEA application, pay the statutory fees, and schedule your appointment at your preferred Bangalore PSK.",
      },
      {
        q: "Which Passport Seva Kendras (PSKs) serve Bengaluru and tech corridors?",
        a: "Under RPO Bengaluru (Koramangala), major passport centers include PSK Bengaluru Lalbagh (Prestige Libra, near Urvashi Theatre), PSK Bengaluru Whitefield (GM Tech Park, EPIP Zone, near Nallurhalli Metro Station — relocated from Sai Arcade Marathahalli), and POPSK Jalahalli (BEL Road).",
      },
      {
        q: "Can IT professionals in Bangalore apply if their permanent address is outside Karnataka?",
        a: "Yes. Current address proof in Bangalore is required (e.g., Registered Rent Agreement, Bank Passbook of a nationalized/private bank with stamped photo and Bangalore address, or HR letter on company letterhead with active utility bills).",
      },
      {
        q: "How is Karnataka Police verification conducted for Bangalore applicants?",
        a: "Bengaluru City Police utilizes the mPassport Police App. A beat constable from your jurisdiction police station conducts field verification, takes digital photographs of original IDs, and uploads clearances directly to the MEA system.",
      },
      {
        q: "How quickly can I get a Tatkaal passport in Bangalore for urgent onsite international travel?",
        a: "Tatkaal applications with valid 3-of-13 compliance documents are prioritized by RPO Bengaluru and dispatched within 1 to 3 working days following counter biometric capture.",
      },
    ],
  },
  {
    slug: "passport-agent-chennai",
    cityName: "Chennai",
    stateOrRegion: "Tamil Nadu",
    backHref: "/passport-agent-chennai",
    faqs: [
      {
        q: "Can Chennai residents complete the full passport application process online?",
        a: "Yes. Our Chennai service is 100% online. You send your documents via WhatsApp or our online intake form. Our consultants audit all paperwork, file the official MEA application, and reserve your biometric slot at your preferred Chennai PSK.",
      },
      {
        q: "Which PSKs operate under Regional Passport Office (RPO) Chennai?",
        a: "RPO Chennai (Rayala Towers, Anna Salai) operates 3 primary Passport Seva Kendras: PSK Saligramam (Arcot Road), PSK Aminjikarai (Poonamallee High Road), and PSK Tambaram (GST Road).",
      },
      {
        q: "How does Tamil Nadu Police verification work for Chennai passport applicants?",
        a: "The electronic file is sent from the PSK counter to the Greater Chennai Police Commissionerate. A local beat officer visits your address, inspects your original certificates, and collects witness statements from two resident neighbors.",
      },
      {
        q: "Can Non-Resident Indians (NRIs) and seafarers in Chennai get expedited PCC and passport renewals?",
        a: "Yes. Our team assists overseas workers, seafarers with CDC books, and Gulf emigrants with expedited Police Clearance Certificates (PCC) and Tatkaal passport renewals within 1 to 3 days.",
      },
      {
        q: "What documents are required to apply for Non-ECR status in Chennai?",
        a: "To obtain Non-ECR status, you must submit your 10th Class SSLC marksheet or a higher degree certificate from an accredited Tamil Nadu board or recognized university, exempting you from emigration check requirements.",
      },
    ],
  },
  {
    slug: "passport-agent-delhi",
    cityName: "Delhi NCR",
    stateOrRegion: "National Capital Region",
    backHref: "/passport-agent-delhi",
    faqs: [
      {
        q: "Which Regional Passport Office (RPO) and PSKs handle applications in Delhi NCR?",
        a: "RPO Delhi (Hudco Vishala Building, Bhikaji Cama Place) oversees jurisdictions across Delhi and adjoining areas. Biometric appointments are processed at PSK Jhandewalan, PSK Shalimar Place (Outer Ring Road), and PSK Gurugram.",
      },
      {
        q: "How fast can I get a Tatkaal passport appointment in Delhi?",
        a: "Tatkaal appointments are booked under MEA priority quotas and typically dispatched within 1 to 3 business days following successful counter verification, provided all 3-of-13 mandatory Tatkaal compliance documents are pre-audited.",
      },
      {
        q: "How is Delhi Police verification conducted for passport applicants?",
        a: "After biometric clearance at the PSK, your file is electronically routed to your local Delhi Police Special Branch / Police Station. An officer contacts you to inspect original address proofs and requires verification signatures from two local resident neighbors.",
      },
      {
        q: "Can I renew an expired Indian passport if I live in Delhi on rent?",
        a: "Yes. Renters in Delhi can submit a Registered Rent Agreement (minimum 1-year tenure) or active Aadhaar with updated Delhi rental address, paired with an active electricity or piped gas bill in the landlord's name.",
      },
      {
        q: "What should I do if my passport application is stalled or placed 'On Hold' at RPO Delhi?",
        a: "Common reasons for files being placed on hold include address mismatches, missing gazette notifications for surname changes, or adverse police reports. We review your objection notice, draft required legal affidavits, and prepare your response dossier for prompt file clearance.",
      },
    ],
  },
  {
    slug: "passport-agent-hyderabad",
    cityName: "Hyderabad",
    stateOrRegion: "Telangana",
    backHref: "/passport-agent-hyderabad",
    faqs: [
      {
        q: "Is there any requirement to visit your office in person from Hyderabad?",
        a: "No. Our services for Hyderabad and Telangana are 100% remote and digital. You share your files over WhatsApp or our online intake form. We pre-vet all documents, format your Annexures, file on Passport Seva, and book your preferred PSK counter slot.",
      },
      {
        q: "Which PSKs operate under Regional Passport Office (RPO) Hyderabad?",
        a: "RPO Hyderabad (Secunderabad) operates 3 major Passport Seva Kendras: PSK Ameerpet (Aditya Enclave), PSK Begumpet (Gowra Trinity), and PSK Tolichowki. In addition, POPSKs operate across Warangal, Nizamabad, and Karimnagar.",
      },
      {
        q: "How does Telangana Police verification proceed for Hyderabad applicants?",
        a: "The electronic passport dossier is transferred to the Hyderabad/Cyberabad/Rachakonda Police Commissionerate. A designated Special Branch officer conducts physical verification with your neighbors and audits original certificates.",
      },
      {
        q: "Can students in Hyderabad traveling to the USA, UK, or Europe get emergency Tatkaal passports?",
        a: "Yes. Students with confirmed university admissions, I-20 forms, or tight visa appointment dates can apply under the Tatkaal fast-track category with pre-audited 3-of-13 identity proofs.",
      },
      {
        q: "How do I resolve name spelling discrepancies in my SSC Memo vs Aadhaar in Hyderabad?",
        a: "Discrepancies between your Telangana SSC 10th Marks Memo and Aadhaar will lead to rejection at PSK counters. We guide you through biometric Aadhaar demographic alignment or state gazette notifications to ensure first-pass approval.",
      },
    ],
  },
  {
    slug: "passport-agent-kolkata",
    cityName: "Kolkata",
    stateOrRegion: "West Bengal",
    backHref: "/passport-agent-kolkata",
    faqs: [
      {
        q: "How does your 100% online passport service operate for Kolkata applicants?",
        a: "You do not need to visit an agent's counter in person. Share your identity proof photographs via WhatsApp. Our compliance specialists verify all names, spellings, and address proofs, file the online application, and book your appointment slot at PSK Anandapur or local POPSKs.",
      },
      {
        q: "Which Passport Seva Kendras (PSKs) serve Kolkata and West Bengal?",
        a: "Under RPO Kolkata (Brabourne Road), the primary large-scale passport center is PSK Anandapur (near Ruby General Hospital, EM Bypass). Additional POPSKs operate across Howrah, Barasat, Siliguri, and Asansol.",
      },
      {
        q: "How is police verification carried out under Kolkata Police and Bidhannagar Police?",
        a: "Following your biometric capture at PSK Anandapur, your dossier is transmitted to the Kolkata Police Special Branch or Bidhannagar / Howrah Police. An investigating officer verifies your residential stay and reviews original documents.",
      },
      {
        q: "How do I resolve name spelling discrepancies in West Bengal Madhyamik Admit Card vs Aadhaar?",
        a: "Discrepancies between Madhyamik (10th) marksheets and Aadhaar are a primary cause of rejection at PSK Anandapur. We draft necessary legal affidavits and guide you through demographic correction before your counter appointment.",
      },
      {
        q: "Can I apply for a Tatkaal passport in Kolkata for emergency international travel?",
        a: "Yes. Tatkaal applications supported by 3-of-13 mandatory pre-audited government documents are expedited by RPO Kolkata and dispatched within 1 to 3 business days.",
      },
    ],
  },
  {
    slug: "passport-agent-mumbai",
    cityName: "Mumbai",
    stateOrRegion: "Maharashtra",
    backHref: "/passport-agent-mumbai",
    faqs: [
      {
        q: "Do I need to visit your office in person to get passport assistance in Mumbai?",
        a: "No. Our services for Mumbai are 100% online. You simply upload your documents securely via WhatsApp or our online intake form. Our senior compliance team audits every character, formats your forms, and reserves your verified appointment slot at your preferred Mumbai PSK.",
      },
      {
        q: "Which Passport Seva Kendras (PSKs) operate under RPO Mumbai?",
        a: "RPO Mumbai (BKC Bandra) operates major Passport Seva Kendras at Lower Parel (Trade World), Andheri East, and Malad. In addition, POPSKs operate across Navi Mumbai, Thane, and Kalyan.",
      },
      {
        q: "How does Mumbai Police Special Branch verification work for passport holders?",
        a: "In Mumbai, police verification is coordinated through the Mumbai Police Special Branch (SB-II, CID). Following your PSK counter submission, your local police station will call you to verify physical residence documents and address tenure.",
      },
      {
        q: "Can Mumbai citizens living on rent apply with a leave-and-license agreement?",
        a: "Yes. In Maharashtra, a Registered Leave and License Agreement registered with the Department of Registration and Stamps (e-filing) is officially accepted as valid residential address proof when supported by utility bills.",
      },
      {
        q: "Can seafarers (Merchant Navy) and offshore workers in Mumbai get expedited passport renewal?",
        a: "Yes. Merchant Navy personnel with Continuous Discharge Certificates (CDC) or urgent sea contracts qualify for priority Tatkaal processing. Our team drafts company sponsorship annexures for instant approval.",
      },
    ],
  },
  {
    slug: "passport-agent-pune",
    cityName: "Pune",
    stateOrRegion: "Maharashtra",
    backHref: "/passport-agent-pune",
    faqs: [
      {
        q: "How does the online passport consultation work for Pune applicants?",
        a: "You simply send your identity and address documents to our team over WhatsApp. We complete full compliance auditing, fill out the official Passport Seva application, pay fees, and lock in your appointment at PSK Mundhwa or local POPSKs.",
      },
      {
        q: "Where is the primary Passport Seva Kendra (PSK) located in Pune?",
        a: "The primary PSK in Pune is located at Mundhwa (Zero One, Pingale Wasti, Koregaon Park Annexe). RPO Pune is situated on Senapati Bapat Road, Shivajinagar. In addition, POPSKs operate in Pimpri-Chinchwad and Kolhapur.",
      },
      {
        q: "Can Pune IT professionals living in rental housing apply with a registered agreement?",
        a: "Yes. An officially registered Leave and License agreement under the Maharashtra e-Registration system is legally recognized as valid address proof when paired with bank statements or utility bills.",
      },
      {
        q: "How long does Pune Police verification take after counter clearance?",
        a: "Pune City Police and Pimpri-Chinchwad Police Commissionerates generally complete verification within 7 to 14 days for normal applications, and post-issuance verification for Tatkaal cases.",
      },
      {
        q: "What is required for passport renewal when previous passport has minor wear or damaged covers?",
        a: "If your passport cover is damaged or lamination has separated, it must be filed under the 'Damaged Passport' re-issue category with an Annexure F explanation affidavit. Our team drafts the affidavit for immediate clearance.",
      },
    ],
  },
  {
    slug: "passport-agent-sonipat",
    cityName: "Sonipat",
    stateOrRegion: "Haryana",
    backHref: "/passport-agent-sonipat",
    faqs: [
      {
        q: "Where is the Sonipat Post Office Passport Seva Kendra (POPSK) located?",
        a: "The Sonipat POPSK is located in the Head Post Office complex in Model Town, Old DC Road, Sonipat. Our consultancy office is at Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001, enabling immediate walk-in document photocopying, notarization, and checklist audits before counter entry.",
      },
      {
        q: "Can I get an appointment at Sonipat POPSK on the same week?",
        a: "Yes. Normal appointments at POPSK Sonipat are generally available within 3 to 7 working days, while Tatkaal priority slots can be expedited in 1 to 3 days under jurisdictional quotas.",
      },
      {
        q: "How is Haryana Police verification carried out for Sonipat residents?",
        a: "The electronic file from POPSK Sonipat is forwarded to the Superintendent of Police (SP) Office Sonipat, then to your local police station (e.g., City Sonipat, Civil Lines, Kundli, Rai, or Ganaur). Two local neighbor witness statements and original documents are audited.",
      },
      {
        q: "Do you assist applicants from adjoining Haryana districts like Panipat, Rohtak, and Jind?",
        a: "Yes. Citizens from Panipat, Rohtak, Jind, and Karnal frequently visit our Model Town desk for complex name change gazette documentation, minor passport affidavits, and urgent Tatkaal booking.",
      },
      {
        q: "Can I apply for a minor child's passport at the Sonipat POPSK?",
        a: "Yes. Minor passport applications require both parents' original passports and Annexure D (consent affidavit). If either parent is abroad, specific consular attestation rules apply, which our office drafts and verifies.",
      },
    ],
  },
];

export const STATIC_CITY_FAQS_BY_SLUG: Record<string, StaticCityFaqConfig> = Object.fromEntries(
  STATIC_CITY_FAQS.map((item) => [item.slug, item])
);
