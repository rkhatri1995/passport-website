/**
 * Single source of truth for The Passports Experts business identity,
 * office address, Google rating, and operating hours.
 */
export const BUSINESS_CONFIG = {
  brandName: "The Passports Experts",
  phone: "+91-70829-42901",
  phoneDigits: "917082942901",
  email: "infotech@thepassportsexperts.com",
  streetAddress:
    "Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town",
  addressLocality: "Sonipat",
  addressRegion: "Haryana",
  postalCode: "131001",
  addressCountry: "IN",
  fullAddress:
    "Shop No 2, near Post office Passport seva Kendra POPSK, opposite Mid Town Indian Oil Petrol Pump, Jeewan Nagar, Model Town, Sonipat, Haryana 131001",
  ratingValue: "4.9",
  reviewCount: "250",
  reviewCountDisplay: "250+",
  ratingBadgeShort: "4.9★ (250+ Verified Reviews)",
  ratingBannerText: "Based on 250+ Verified Reviews",
  hoursText: "Open 24/7",
  openingHoursShort: "Mo-Su 00:00-23:59",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification" as const,
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  aggregateRatingSchema: {
    "@type": "AggregateRating" as const,
    ratingValue: "4.9",
    reviewCount: "250",
  },
} as const;
