export type ServiceCategoryKey =
  | "popular"
  | "passport"
  | "pan"
  | "apostille"
  | "visa"
  | "voter"
  | "gazette"
  | "msme"
  | "loc";

export interface ApplyFieldOption {
  label: string;
  value: string;
}

export interface ApplyModalField {
  id: string;
  label: string;
  type: "text" | "select";
  placeholder?: string;
  required?: boolean;
  options?: ApplyFieldOption[];
}

export interface ApplyCategoryConfig {
  key: ServiceCategoryKey;
  label: string;
  fields: ApplyModalField[];
}

export const COMMON_APPLY_FIELDS = [
  {
    id: "fullName",
    label: "Full Name",
    type: "text" as const,
    placeholder: "Enter your full name",
    required: true,
  },
  {
    id: "phone",
    label: "Mobile / WhatsApp Number",
    type: "tel" as const,
    placeholder: "10-digit mobile number",
    required: true,
  },
  {
    id: "cityState",
    label: "City & State",
    type: "text" as const,
    placeholder: "e.g., Sonipat, Haryana",
    required: true,
  },
];

export const APPLY_MODAL_CONFIG: Record<ServiceCategoryKey, ApplyCategoryConfig> = {
  popular: {
    key: "popular",
    label: "Popular Services",
    fields: [],
  },
  passport: {
    key: "passport",
    label: "Passport",
    fields: [
      {
        id: "urgency",
        label: "Urgency",
        type: "select",
        options: [
          { label: "Normal", value: "Normal" },
          { label: "Tatkaal", value: "Tatkaal" },
        ],
      },
      {
        id: "passportStatus",
        label: "Passport Status",
        type: "select",
        options: [
          { label: "Fresh", value: "Fresh" },
          { label: "Renewal / Re-issue", value: "Renewal / Re-issue" },
          { label: "PCC / Other", value: "PCC / Other" },
        ],
      },
    ],
  },
  pan: {
    key: "pan",
    label: "PAN Card",
    fields: [
      {
        id: "applicantType",
        label: "Applicant Type",
        type: "select",
        options: [
          { label: "Individual", value: "Individual" },
          { label: "NRI", value: "NRI" },
          { label: "Firm / Company / HUF", value: "Firm / Company / HUF" },
        ],
      },
    ],
  },
  apostille: {
    key: "apostille",
    label: "Apostille & Attestation",
    fields: [
      {
        id: "destinationCountry",
        label: "Destination Country",
        type: "text",
        placeholder: "e.g., UAE, Germany, USA",
      },
      {
        id: "documentType",
        label: "Document Type",
        type: "select",
        options: [
          { label: "Educational", value: "Educational" },
          { label: "Personal", value: "Personal" },
          { label: "Commercial", value: "Commercial" },
        ],
      },
    ],
  },
  visa: {
    key: "visa",
    label: "Visa & Immigration",
    fields: [
      {
        id: "travelMonth",
        label: "Planned Travel Month",
        type: "text",
        placeholder: "e.g., March 2027",
      },
      {
        id: "travellers",
        label: "Travellers",
        type: "select",
        options: [
          { label: "1", value: "1" },
          { label: "2", value: "2" },
          { label: "3+", value: "3+" },
        ],
      },
    ],
  },
  voter: {
    key: "voter",
    label: "Voter ID",
    fields: [
      {
        id: "epicNumber",
        label: "Existing EPIC Number (optional)",
        type: "text",
        placeholder: "e.g., ABC1234567",
      },
    ],
  },
  gazette: {
    key: "gazette",
    label: "Gazette of India",
    fields: [
      {
        id: "gazetteType",
        label: "Gazette Type",
        type: "select",
        options: [
          { label: "Adult Name Change", value: "Adult Name Change" },
          { label: "Minor Name Change", value: "Minor Name Change" },
          { label: "Surname", value: "Surname" },
          { label: "Document Correction", value: "Document Correction" },
          { label: "Religion / Gender", value: "Religion / Gender" },
        ],
      },
    ],
  },
  msme: {
    key: "msme",
    label: "Business & MSME (Udyam)",
    fields: [
      {
        id: "businessType",
        label: "Business Type",
        type: "select",
        options: [
          { label: "Proprietorship", value: "Proprietorship" },
          { label: "Partnership / LLP", value: "Partnership / LLP" },
          { label: "Pvt Ltd / Other", value: "Pvt Ltd / Other" },
        ],
      },
    ],
  },
  loc: {
    key: "loc",
    label: "Legal Assistance — LOC",
    fields: [
      {
        id: "situation",
        label: "Situation",
        type: "select",
        options: [
          { label: "Check / Risk Assessment", value: "Check / Risk Assessment" },
          { label: "Stopped at Airport", value: "Stopped at Airport" },
          {
            label: "Pending Case / Travel Permission",
            value: "Pending Case / Travel Permission",
          },
          { label: "Bail / Case Closed", value: "Bail / Case Closed" },
        ],
      },
    ],
  },
};
