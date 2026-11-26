import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "The Passport Experts | India's Trusted Passport & Document Consultancy",
  description:
    "Architects of speed and iron-clad compliance. Fast-track Tatkaal passports in 1-3 days, passport renewals, minor passports, PCC, and legal gazette name change with 100% first-attempt MEA approval guarantee. Located in Sonipat, Haryana.",
  keywords: [
    "The Passport Experts",
    "Tatkaal Passport Agent",
    "Sonipat Passport Agent",
    "POPSK Sonipat",
    "Passport Renewal Delhi NCR",
    "Fast Track Tatkaal Passport",
    "PCC Police Clearance Certificate",
    "Minor Passport India",
    "Gazette Name Change",
  ],
  authors: [{ name: "The Passport Experts" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className="antialiased bg-[#FAF7F2] text-[#0F172A] min-h-screen">
        {children}
      </body>
    </html>
  );
}
