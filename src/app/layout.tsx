import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./theme.css";
import { getHomepageJsonLd } from "@/lib/jsonLd";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import GoldenAirplaneScroll from "@/components/GoldenAirplaneScroll";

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
    "Online passport form filling, document pre-checks & PSK/POPSK slot guidance across India for Fresh, Renewal, Tatkaal & Lost applications. Government fees separate.",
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
      "Error-free passport form filling, document verification & PSK/POPSK appointment guidance across all Indian states and UTs.",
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
      "Guided passport form filling, document pre-check & PSK slot support across India.",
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
        <style
          dangerouslySetInnerHTML={{
            __html: `.goog-te-banner-frame,.skiptranslate iframe{display:none!important}body{top:0!important}.goog-te-gadget{font-size:0!important}`,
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
        <GoldenAirplaneScroll />
        <LanguageSwitcher />
        {children}
        {/* Sticky trust/contact bar: WhatsApp + Call hamesha dikhe */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#060B14]/95 px-3 py-2 backdrop-blur sm:left-auto sm:right-4 sm:bottom-4 sm:rounded-full sm:border sm:px-2">
          <div className="mx-auto flex max-w-md items-center justify-center gap-2">
            <a
              href="https://wa.me/917082942901?text=Hello%2C%20I%20need%20information%20about%20a%20passport"
              className="flex-1 rounded-full bg-green-600 px-4 py-2.5 text-center text-sm font-black text-white shadow hover:bg-green-700 sm:flex-none sm:px-5"
            >
              💬 WhatsApp: 7082942901
            </a>
            <a
              href="tel:+917082942901"
              className="flex-1 rounded-full bg-blue-700 px-4 py-2.5 text-center text-sm font-black text-white shadow hover:bg-blue-800 sm:flex-none sm:px-5"
            >
              📞 Call Now
            </a>
          </div>
          <p className="mt-1 text-center text-[11px] font-semibold text-blue-200 sm:hidden">
            ★ 4.8 · 496 Google reviews · Since 2011 · Normal ₹499 · Tatkaal ₹999
          </p>
        </div>
        <div aria-hidden className="h-20 sm:h-4" />
      </body>
    </html>
  );
}
