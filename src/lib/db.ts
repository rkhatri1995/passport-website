import fs from "fs/promises";
import path from "path";

export interface UserProfile {
  phone: string; // 10 digits
  name: string;
  email?: string;
  city?: string;
  state?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UploadedDocument {
  id: string;
  docType: string;
  title: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  mandatory?: boolean;
}

export interface ApplicationMilestone {
  stage: string;
  title: string;
  description: string;
  status: "COMPLETED" | "IN_PROGRESS" | "PENDING";
  date?: string;
}

export interface ApplicationRecord {
  id: string; // e.g. TPE-2026-XXXX
  arn: string; // Official Application Reference Number (ARN)
  userPhone: string;
  applicantName: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: string;
  jurisdiction: string;
  status: string; // e.g. "Submitted - Under Desk Audit", "Documents Vetted", "PSK Appointment Scheduled"
  submittedAt: string;
  personalInfo: Record<string, unknown>;
  documents: UploadedDocument[];
  timeline: ApplicationMilestone[];
}

interface DatabaseSchema {
  users: Record<string, UserProfile>; // keyed by 10-digit phone
  applications: Record<string, ApplicationRecord>; // keyed by application id
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "tpe_database.json");

// In-memory cache for fast lookups
let inMemoryDb: DatabaseSchema | null = null;

async function ensureDb(): Promise<DatabaseSchema> {
  if (inMemoryDb) return inMemoryDb;

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(DB_FILE, "utf-8");
    inMemoryDb = JSON.parse(content);
    return inMemoryDb!;
  } catch {
    inMemoryDb = {
      users: {},
      applications: {},
    };
    await persistDb();
    return inMemoryDb!;
  }
}

async function persistDb() {
  if (!inMemoryDb) return;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(inMemoryDb, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to persist database file:", err);
  }
}

// User Operations
export async function getUser(phone: string): Promise<UserProfile | null> {
  const db = await ensureDb();
  const clean = phone.replace(/\D/g, "").slice(-10);
  return db.users[clean] || null;
}

export async function saveUser(profile: Omit<UserProfile, "createdAt" | "updatedAt">): Promise<UserProfile> {
  const db = await ensureDb();
  const clean = profile.phone.replace(/\D/g, "").slice(-10);
  const now = new Date().toISOString();

  const existing = db.users[clean];
  const user: UserProfile = {
    ...profile,
    phone: clean,
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  db.users[clean] = user;
  await persistDb();
  return user;
}

// Application Operations
export async function getUserApplications(phone: string): Promise<ApplicationRecord[]> {
  const db = await ensureDb();
  const clean = phone.replace(/\D/g, "").slice(-10);
  return Object.values(db.applications).filter(app => app.userPhone === clean);
}

export async function getApplicationById(id: string): Promise<ApplicationRecord | null> {
  const db = await ensureDb();
  return db.applications[id] || null;
}

export function generateApplicationId(): string {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `TPE-2026-${randomDigits}`;
}

export async function createApplication(
  data: {
    userPhone: string;
    applicantName: string;
    serviceId: string;
    serviceName: string;
    serviceCategory: string;
    jurisdiction?: string;
    personalInfo: Record<string, unknown>;
    documents: UploadedDocument[];
  }
): Promise<ApplicationRecord> {
  const db = await ensureDb();
  const clean = data.userPhone.replace(/\D/g, "").slice(-10);
  const id = generateApplicationId();
  const now = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const timeline: ApplicationMilestone[] = [
    {
      stage: "1",
      title: "Application Received & Logged",
      description: "Submitted online via Client Portal. Case assigned to Sonipat POPSK Desk.",
      status: "COMPLETED",
      date: now,
    },
    {
      stage: "2",
      title: "Document Vetting & Compliance Audit",
      description: "Documentation Officer checking identity, address, and eligibility proofs.",
      status: "IN_PROGRESS",
      date: "In progress (Est. 2-4 hours)",
    },
    {
      stage: "3",
      title: "Statutory Portal Registration & Fee Payment",
      description: "Form submission on official Government portal and ARN generation.",
      status: "PENDING",
    },
    {
      stage: "4",
      title: "PSK / Counter Physical Appointment",
      description: "Biometric and document verification at assigned Kendra.",
      status: "PENDING",
    },
    {
      stage: "5",
      title: "Final Clearance & Dispatch",
      description: "Police verification sign-off and official document dispatch via Speed Post.",
      status: "PENDING",
    },
  ];

  const record: ApplicationRecord = {
    id,
    arn: id,
    userPhone: clean,
    applicantName: data.applicantName,
    serviceId: data.serviceId,
    serviceName: data.serviceName,
    serviceCategory: data.serviceCategory,
    jurisdiction: data.jurisdiction || "POPSK Sonipat Adjacent Desk",
    status: "Submitted - Document Audit",
    submittedAt: now,
    personalInfo: data.personalInfo,
    documents: data.documents,
    timeline,
  };

  db.applications[id] = record;
  await persistDb();
  return record;
}
