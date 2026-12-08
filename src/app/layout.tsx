import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://thepassportsexperts.com"),
  title: {
    default: "Online Passport Consultancy India | Fresh, Renewal & Tatkaal",
    template: "%s | The Passports Experts",
  },
  description:
    "Online passport form filing, document pre-checks & PSK/POPSK slot guidance across India for Fresh, Renewal, Tatkaal & Lost applications. Govt fees separate.",
  keywords: [
    "Online Passport Consultancy India",
    "Passport Agent India",
    "Tatkaal Passport Assistance India",
    "Passport Renewal Consultant India",
    "Fresh Passport Online Help",
    "Lost Passport Reissue India",
    "PCC Police Clearance Certificate India",
    "Passport Document Pre-Check",
    "The Passports Experts",
  ],
  authors: [{ name: "The Passports Experts" }],
  openGraph: {
    title: "Online Passport Consultancy India | Fresh, Renewal & Tatkaal",
    description:
      "Error-free passport form filing, document verification & PSK/POPSK appointment guidance across all Indian states and UTs.",
    url: "https://thepassportsexperts.com",
    siteName: "The Passports Experts",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        alt: "The Passports Experts",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Online Passport Consultancy India | Fresh, Renewal & Tatkaal",
    description:
      "Guided passport form filing, document pre-check & PSK slot support across India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased bg-[#F8FAFC] text-[#0F172A] min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
