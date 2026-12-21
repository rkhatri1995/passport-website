import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { getHomepageJsonLd } from "@/lib/jsonLd";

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
    default: "Passport Agent India | Passport Renewal, Tatkal & Passport Seva Help",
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
    <html
      lang="en"
      data-theme="passport"
      className={`light ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `html.intro-pending,html.intro-pending body{background:#070D19!important;background-color:#070D19!important;overflow:hidden!important}html.intro-pending body>*:not(#welcome-loading-screen){opacity:0!important;pointer-events:none!important}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getHomepageJsonLd()) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(window.location.pathname==='/'&&!sessionStorage.getItem('intro_seen')){document.documentElement.classList.add('intro-pending');}}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased bg-[#060B14] text-[#F8FAFC] min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
