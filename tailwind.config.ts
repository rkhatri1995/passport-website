import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Luxurious White & Creamy Background System
        navy: {
          950: "#FAF7F2", // Ultra-Luxe Warm Cream / Soft Alabaster Canvas
          900: "#FFFFFF", // Crisp Pure White for Cards, Drawers & Modals
          850: "#F4EFE6", // Warm Cream Ivory for Elevated Sections & Inputs
          800: "#EAE2D5", // Warm Cream Border, Inactive Tabs & Subtle Dividers
          700: "#D9CEBA", // Defined Warm Stone Border & Hover States
          600: "#B8A992", // Muted Border Accent
        },
        // Inverted Slate: Crisp Black & Dark Charcoal Typography
        slate: {
          50: "#020617",
          100: "#000000", // Pure Black for Primary Headings & Bold Titles
          200: "#111827", // Rich Black for Secondary Titles & Key Labels
          300: "#1F2937", // Crisp Charcoal Black for Paragraphs & Body Copy
          400: "#374151", // Dark Slate for Subheadings & Descriptions
          500: "#4B5563", // Medium Dark Slate for Captions & Timestamps
          600: "#6B7280", // Subtle Slate for Dividers & Placeholders
          700: "#9CA3AF",
          800: "#D1D5DB",
          900: "#E5E7EB",
          950: "#F3F4F6",
        },
        // Gold mapped to Black (Removing all golden text/accents)
        gold: {
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#000000",
          400: "#000000", // Mapped to Pure Black
          500: "#000000", // Mapped to Pure Black
          600: "#000000",
          700: "#000000",
          shine: "#FFFFFF",
        },
        cobalt: {
          400: "#000000",
          500: "#111827",
          600: "#1F2937",
          700: "#374151",
        },
        tatkaal: {
          400: "#000000",
          500: "#000000",
          600: "#000000",
          700: "#000000",
        },
      },
      fontFamily: {
        mono: ["IBM Plex Mono", "Courier New", "monospace"],
        mrz: ["OCR-B", "Courier New", "monospace"],
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s infinite linear",
        "float": "float 4s ease-in-out infinite",
        "gold-glow": "goldGlow 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        goldGlow: {
          "0%, 100%": { opacity: "0.4", filter: "drop-shadow(0 0 15px rgba(253, 230, 138, 0.3))" },
          "50%": { opacity: "0.8", filter: "drop-shadow(0 0 25px rgba(254, 240, 138, 0.6))" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
