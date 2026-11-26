export interface ServiceDocumentRequirement {
  id: string;
  name: string;
  description: string;
  mandatory: boolean;
  acceptedFormats: string;
}

export interface ServiceFormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  placeholder?: string;
  options?: string[];
  required: boolean;
  helpText?: string;
}

export interface ServiceDefinition {
  id: string;
  name: string;
  category: "passport" | "allied" | "nri";
  categoryLabel: string;
  timeline: string;
  badge?: string;
  description: string;
  instructions: string;
  documents: ServiceDocumentRequirement[];
  fields: ServiceFormField[];
}

export const SERVICE_DEFINITIONS: Record<string, ServiceDefinition> = {
  "fresh-passport": {
    id: "fresh-passport",
    name: "Fresh / Normal Passport",
    category: "passport",
    categoryLabel: "Passport Services",
    timeline: "10–20 Business Days",
    description: "Standard first-time adult passport issuance with 36 or 60 pages booklet.",
    instructions: "Ensure applicant holds valid Aadhaar and DOB proof. Non-ECR status requires 10th pass certificate.",
    documents: [
      {
        id: "doc_aadhaar",
        name: "Aadhaar Card (Front & Back)",
        description: "Clear color scan of Aadhaar card with updated residential address.",
        mandatory: true,
        acceptedFormats: "PDF, JPG, PNG (Max 5MB)",
      },
      {
        id: "doc_dob",
        name: "Proof of Date of Birth (Birth Certificate or 10th Marksheet)",
        description: "Government issued Birth Certificate or Class 10th Board Certificate.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_address",
        name: "Current Address Proof",
        description: "Bank Passbook with photo, utility bill (under 3 mos), or rent agreement.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_nonecr",
        name: "Educational Qualification Proof (For Non-ECR)",
        description: "Matriculation (10th) passing certificate or higher degree.",
        mandatory: false,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "fullName", label: "Full Legal Name (As per Aadhaar)", type: "text", required: true, placeholder: "e.g. Rahul Sharma" },
      { name: "dob", label: "Date of Birth", type: "date", required: true },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Transgender"], required: true },
      { name: "maritalStatus", label: "Marital Status", type: "select", options: ["Single", "Married", "Divorced", "Widowed"], required: true },
      { name: "birthPlace", label: "Place of Birth (City / Village & State)", type: "text", required: true, placeholder: "e.g. Sonipat, Haryana" },
      { name: "fatherName", label: "Father's Full Name", type: "text", required: true, placeholder: "e.g. Suresh Sharma" },
      { name: "motherName", label: "Mother's Full Name", type: "text", required: true, placeholder: "e.g. Sunita Sharma" },
      { name: "spouseName", label: "Spouse's Name (If Married)", type: "text", required: false, placeholder: "Leave blank if unmarried" },
      { name: "education", label: "Highest Educational Level", type: "select", options: ["10th Pass & Above (Non-ECR)", "Graduate & Above", "Below 10th Standard (ECR)"], required: true },
      { name: "employmentType", label: "Employment Type", type: "select", options: ["Private Sector", "Government / PSU", "Self-Employed", "Student", "Homemaker", "Retired"], required: true },
      { name: "aadhaarNumber", label: "12-Digit Aadhaar Number", type: "text", required: true, placeholder: "XXXX XXXX XXXX" },
      { name: "address", label: "Complete Residential Address", type: "textarea", required: true, placeholder: "House No, Street, Landmark, District, State" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "131001" },
    ],
  },

  "tatkaal-passport": {
    id: "tatkaal-passport",
    name: "Tatkaal Fast-Track Passport",
    category: "passport",
    categoryLabel: "Passport Services",
    timeline: "1–3 Business Days",
    badge: "URGENT",
    description: "Urgent expedited passport processing prioritized by MEA with post-issuance police check.",
    instructions: "Requires mandatory verification of 3-of-13 official government documents under MEA Tatkaal norms.",
    documents: [
      {
        id: "doc_aadhaar_tatkaal",
        name: "Aadhaar Card (With Linked Mobile)",
        description: "Primary mandatory identity and address document for Tatkaal queue.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_dob_tatkaal",
        name: "Proof of Date of Birth (Birth Certificate or 10th Marksheet)",
        description: "Official municipal birth record or 10th secondary school certificate.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_tatkaal_3of13",
        name: "Secondary Tatkaal Document (Voter ID / Driving License / Service ID)",
        description: "Any 1 from the official 13 Tatkaal list (PAN, Voter ID, Driving License, Govt ID, Bank Passbook).",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_annexure_f",
        name: "Emergency Proof / Flight Ticket / Annexure F (Optional)",
        description: "Proof of urgent travel reason, job offer abroad, or sworn urgency affidavit.",
        mandatory: false,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "fullName", label: "Full Legal Name", type: "text", required: true, placeholder: "e.g. Rahul Sharma" },
      { name: "dob", label: "Date of Birth", type: "date", required: true },
      { name: "urgencyReason", label: "Reason for Tatkaal Urgency", type: "select", options: ["Emergency Flight / Travel Booking", "Job / Employment Joining Abroad", "Medical Treatment Overseas", "Education / University Admission Deadline", "Expired Passport Before Trip"], required: true },
      { name: "plannedTravelDate", label: "Expected Departure Date", type: "date", required: true },
      { name: "fatherName", label: "Father's Full Name", type: "text", required: true, placeholder: "Father's legal name" },
      { name: "motherName", label: "Mother's Full Name", type: "text", required: true, placeholder: "Mother's legal name" },
      { name: "bookletPages", label: "Booklet Pages Needed", type: "select", options: ["36 Pages (Standard Fast-Track)", "60 Pages (Jumbo Booklet)"], required: true },
      { name: "address", label: "Current Residential Address", type: "textarea", required: true, placeholder: "Complete residence details" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "passport-renewal": {
    id: "passport-renewal",
    name: "Passport Renewal / Re-issue",
    category: "passport",
    categoryLabel: "Passport Services",
    timeline: "Standard / Tatkaal Available",
    description: "Re-issue of expired passport booklet, exhausted pages, damaged booklet, or change in personal particulars.",
    instructions: "Previous passport booklet must be surrendered at PSK. A new 10-year booklet will be issued.",
    documents: [
      {
        id: "doc_old_passport",
        name: "Old Passport (First 2 & Last 2 Pages)",
        description: "Front bio-data page and last address page of the existing booklet.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_aadhaar_renew",
        name: "Aadhaar Card (Current Address Proof)",
        description: "Required to re-confirm current residential address.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_address_change",
        name: "Address Change Proof (If address changed since last passport)",
        description: "Utility bill, registered rent agreement, or bank passbook.",
        mandatory: false,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "fullName", label: "Full Legal Name", type: "text", required: true, placeholder: "As per old passport" },
      { name: "oldPassportNo", label: "Old / Existing Passport Number", type: "text", required: true, placeholder: "e.g. Z1234567" },
      { name: "oldExpiryDate", label: "Old Passport Expiry Date", type: "date", required: true },
      { name: "placeOfIssue", label: "Place of Issue of Old Passport", type: "text", required: true, placeholder: "e.g. Delhi / Chandigarh" },
      { name: "reissueReason", label: "Reason for Re-issue", type: "select", options: ["Validity Expired within 3 years", "Validity Expired more than 3 years ago", "Validity due to expire within 1 year", "Exhaustion of Booklet Pages", "Change in Address / Name"], required: true },
      { name: "address", label: "Present Residential Address", type: "textarea", required: true, placeholder: "Current address" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "131001" },
    ],
  },

  "minor-passport": {
    id: "minor-passport",
    name: "Minor Passport (<18 Years)",
    category: "passport",
    categoryLabel: "Passport Services",
    timeline: "5–15 Business Days",
    description: "Fresh or renewal passport issuance for infants, children, and teenagers up to 18 years of age.",
    instructions: "Both parents' consent and Annexure D are mandatory. Validity is 5 years or until age 18.",
    documents: [
      {
        id: "doc_minor_birth",
        name: "Child's Municipal Birth Certificate",
        description: "Digitally signed CRS or Municipal Corporation birth certificate.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_parents_passports",
        name: "Parents' Passport Copies (Father & Mother)",
        description: "First & last pages of both parents' valid passports (if available).",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_annexure_d",
        name: "Annexure D (Parental Consent Declaration)",
        description: "Standard statutory consent signed by both parents.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "minorName", label: "Minor's Full Name", type: "text", required: true, placeholder: "Child's legal name" },
      { name: "dob", label: "Child's Date of Birth", type: "date", required: true },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female"], required: true },
      { name: "fatherName", label: "Father's Full Name", type: "text", required: true, placeholder: "Father's name" },
      { name: "motherName", label: "Mother's Full Name", type: "text", required: true, placeholder: "Mother's name" },
      { name: "fatherPassportNo", label: "Father's Passport No (If held)", type: "text", required: false, placeholder: "Optional" },
      { name: "motherPassportNo", label: "Mother's Passport No (If held)", type: "text", required: false, placeholder: "Optional" },
      { name: "address", label: "Parents' Current Residential Address", type: "textarea", required: true, placeholder: "Residence address" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "pcc": {
    id: "pcc",
    name: "Police Clearance Certificate (PCC)",
    category: "passport",
    categoryLabel: "Passport Services",
    timeline: "7–14 Business Days",
    description: "Official MEA Police Clearance Certificate for immigration, work visas, or overseas residency.",
    instructions: "Requires valid Indian passport and supporting foreign visa/immigration employment letter.",
    documents: [
      {
        id: "doc_passport_pcc",
        name: "Valid Indian Passport (Original Scan)",
        description: "First & last page of current unexpired passport.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_pcc_proof",
        name: "Foreign Visa / Immigration / Job Offer Document",
        description: "Official embassy letter, visa checklist, or employment contract requiring PCC.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_address_pcc",
        name: "Proof of Present Residential Address",
        description: "Aadhaar or utility bill matching your jurisdictional police station.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "applicantName", label: "Applicant Name (As on Passport)", type: "text", required: true, placeholder: "Name on passport" },
      { name: "passportNo", label: "Passport Number", type: "text", required: true, placeholder: "e.g. M1234567" },
      { name: "targetCountry", label: "Country for which PCC is Required", type: "text", required: true, placeholder: "e.g. Canada, UK, Australia, UAE" },
      { name: "purpose", label: "Purpose of PCC", type: "select", options: ["Immigration / Permanent Residency", "Employment / Work Visa", "Student Visa / Higher Education", "Long-Term Residence Permit"], required: true },
      { name: "currentPoliceStation", label: "Jurisdictional Police Station", type: "text", required: true, placeholder: "e.g. City Police Station, Sonipat" },
      { name: "address", label: "Present Residential Address", type: "textarea", required: true, placeholder: "Address" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "pan-card": {
    id: "pan-card",
    name: "PAN Card Services (New & Correction)",
    category: "allied",
    categoryLabel: "Allied Documentation",
    timeline: "3–7 Business Days",
    description: "New PAN allotment, instant e-PAN, photo/signature update, or demographic correction under NSDL/UTI.",
    instructions: "Aadhaar-linked mobile number enables instant e-Sign and express PVC card delivery.",
    documents: [
      {
        id: "doc_pan_aadhaar",
        name: "Aadhaar Card",
        description: "Mandatory identity, address, and date of birth proof for PAN issuance.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_existing_pan",
        name: "Copy of Existing PAN Card (For Correction/Reprint)",
        description: "Scan of previous physical PAN card or allotment letter.",
        mandatory: false,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_name_proof",
        name: "Name Correction Supporting Proof (If Name Change)",
        description: "Marriage certificate or Gazette notification if modifying surname or full name.",
        mandatory: false,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "panApplicantName", label: "Full Name to be Printed on PAN", type: "text", required: true, placeholder: "Full name" },
      { name: "fatherName", label: "Father's Full Name (Mandatory for PAN)", type: "text", required: true, placeholder: "Father's name" },
      { name: "dob", label: "Date of Birth", type: "date", required: true },
      { name: "aadhaarNumber", label: "12-Digit Aadhaar Number", type: "text", required: true, placeholder: "XXXX XXXX XXXX" },
      { name: "panType", label: "Service Type", type: "select", options: ["New PAN Card Allotment", "Correction in Name / Father's Name", "Correction in Date of Birth", "Lost Physical PAN Reprint (Same Data)", "Aadhaar-PAN Inoperative Linking"], required: true },
      { name: "existingPanNo", label: "Existing PAN Number (If Correction/Reprint)", type: "text", required: false, placeholder: "ABCDE1234F" },
      { name: "incomeSource", label: "Source of Income", type: "select", options: ["Salary", "Business / Professional", "House Property", "No Income (Student/Dependent)"], required: true },
      { name: "deliveryAddress", label: "Physical Card Delivery Address", type: "textarea", required: true, placeholder: "Delivery address" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "aadhaar-update": {
    id: "aadhaar-update",
    name: "Aadhaar Address Update via HOF",
    category: "allied",
    categoryLabel: "Allied Documentation",
    timeline: "24–72 Hours",
    description: "Update residential address in Aadhaar using Head of Family (HOF) consent without separate utility bills.",
    instructions: "HOF must hold valid Aadhaar and must verify relationship through official government documents.",
    documents: [
      {
        id: "doc_hof_aadhaar",
        name: "Head of Family (HOF) Aadhaar Card",
        description: "Clear copy of HOF's Aadhaar card showing current verified address.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_hof_relation",
        name: "Proof of Relationship Document",
        description: "Ration Card, Family ID, Marriage Certificate, or Birth Certificate linking applicant to HOF.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_hof_declaration",
        name: "HOF Self-Declaration Form",
        description: "Signed consent permitting applicant to share HOF address under UIDAI guidelines.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "applicantName", label: "Applicant Name", type: "text", required: true, placeholder: "Applicant name" },
      { name: "applicantAadhaar", label: "Applicant Aadhaar Number", type: "text", required: true, placeholder: "12 digits" },
      { name: "hofName", label: "Head of Family (HOF) Full Name", type: "text", required: true, placeholder: "HOF name" },
      { name: "hofAadhaar", label: "HOF 12-Digit Aadhaar Number", type: "text", required: true, placeholder: "12 digits" },
      { name: "relationWithHof", label: "Relationship with HOF", type: "select", options: ["Father", "Mother", "Spouse", "Son / Daughter", "Brother / Sister"], required: true },
      { name: "newAddress", label: "New Address to be Updated (HOF Address)", type: "textarea", required: true, placeholder: "Full address" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "gazette-notification": {
    id: "gazette-notification",
    name: "Central Gazette Name Change",
    category: "allied",
    categoryLabel: "Allied Documentation",
    timeline: "3–4 Weeks",
    description: "Official Government of India Central Gazette publication for legal name change, surname correction, or religion change.",
    instructions: "Required by MEA when modifying name by more than 2 letters or adding/removing surnames.",
    documents: [
      {
        id: "doc_affidavit_gazette",
        name: "Notarized Name Change Affidavit",
        description: "Sworn affidavit executed before an Executive Magistrate or Notary Public.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_newspapers",
        name: "Original Newspaper Advertisement Clippings (English & Hindi)",
        description: "Full-page clippings from one Hindi daily and one English national newspaper.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_gazette_id",
        name: "Identity & Address Proof (Aadhaar / Voter ID)",
        description: "Current ID of the applicant.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "oldName", label: "Current Legal Name (Old Name to be Changed)", type: "text", required: true, placeholder: "e.g. Rahul Kumar" },
      { name: "newName", label: "Proposed New Legal Name (To be Published)", type: "text", required: true, placeholder: "e.g. Rahul Sharma" },
      { name: "changeReason", label: "Reason for Name Change", type: "select", options: ["Spelling / Phonetic Correction", "Surname Addition / Deletion", "Post-Marriage Name Change", "Astrological / Numerological", "Religion Conversion"], required: true },
      { name: "fatherName", label: "Father's / Husband's Full Name", type: "text", required: true, placeholder: "Father or husband name" },
      { name: "newspaperHindi", label: "Hindi Newspaper Name & Date", type: "text", required: true, placeholder: "e.g. Dainik Bhaskar, 10 Nov 2026" },
      { name: "newspaperEnglish", label: "English Newspaper Name & Date", type: "text", required: true, placeholder: "e.g. The Times of India, 10 Nov 2026" },
      { name: "address", label: "Permanent Residential Address", type: "textarea", required: true, placeholder: "Address as per affidavit" },
      { name: "pincode", label: "Pincode", type: "text", required: true, placeholder: "Pincode" },
    ],
  },

  "nri-services": {
    id: "nri-services",
    name: "NRI Passport & Consular Services",
    category: "nri",
    categoryLabel: "NRI & Overseas Services",
    timeline: "Expedited Coordination",
    description: "Passport renewal, name correction, and NRI power of attorney orientation for Indian citizens abroad.",
    instructions: "Requires foreign residence permit, work visa, or PR card along with Indian address proof.",
    documents: [
      {
        id: "doc_nri_passport",
        name: "Valid / Expiring Indian Passport Copy",
        description: "Bio-data and address pages of existing passport.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_nri_visa",
        name: "Valid Foreign Visa / PR Card / Work Permit",
        description: "Document proving lawful overseas residency status.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
      {
        id: "doc_nri_india_address",
        name: "Indian Address Proof (Aadhaar / Voter ID / Land Deed)",
        description: "Proof of permanent address in India for police verification clearance.",
        mandatory: true,
        acceptedFormats: "PDF, JPG (Max 5MB)",
      },
    ],
    fields: [
      { name: "applicantName", label: "Applicant Name", type: "text", required: true, placeholder: "Full name" },
      { name: "foreignCountry", label: "Country of Current Overseas Residence", type: "text", required: true, placeholder: "e.g. Canada, USA, UAE, UK" },
      { name: "visaStatus", label: "Current Visa / Residency Status", type: "select", options: ["Permanent Resident (PR)", "Work Permit / Employment Visa", "Student Visa", "Dependent / Family Visa"], required: true },
      { name: "passportNo", label: "Existing Indian Passport Number", type: "text", required: true, placeholder: "Passport number" },
      { name: "indianAddress", label: "Permanent Address in India", type: "textarea", required: true, placeholder: "Indian address for police records" },
      { name: "overseasPhone", label: "Overseas Contact Number (With Country Code)", type: "tel", required: true, placeholder: "+1 / +971 ..." },
      { name: "indianPincode", label: "Indian Address Pincode", type: "text", required: true, placeholder: "Indian pincode" },
    ],
  },
};
