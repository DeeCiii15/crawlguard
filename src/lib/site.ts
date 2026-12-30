import { GOOGLE_PROFILE_URL } from "@/content/reviews";

/**
 * Central site config. Everything marked PLACEHOLDER must be replaced before launch.
 * See README.md -> "Open items to confirm with the client".
 */
export const SITE = {
  name: "CrawlGuard",
  tagline: "Waterproofing services in Florence, SC",
  // Set SITE_URL in .env.local / hosting env once the domain is connected.
  url: (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  // Safety switch: the site is noindex until this is explicitly "true".
  allowIndexing: process.env.ALLOW_INDEXING === "true",
  // PLACEHOLDER (555-01xx numbers are reserved/fictional). Replace with the real 843 number.
  phone: { display: "(843) 555-0100", tel: "+18435550100" },
  // TEMPORARY. Domain is known from the existing site (crawlguard.net) but is not connected yet.
  // Change the address here; the schedule page and structured data read this value.
  email: {
    address: "info@crawlguard.net",
    temporary: true,
  },
  // Change hours here. display is what visitors see; schema feeds structured data.
  hours: {
    display: "Monday–Friday, 8 a.m.–6 p.m.",
    schema: [
      {
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
  },
  // Service-area business: NO public street address. Do not add one.
  baseCity: "Florence, SC",
  // Google Business Profile reviews (all optional until the profile is live).
  reviews: {
    // Elfsight "Google Reviews" widget id, e.g. "1a2b3c4d-...". See .env.example.
    elfsightId: process.env.NEXT_PUBLIC_REVIEWS_ELFSIGHT_ID ?? "",
    // Or any provider's iframe embed URL.
    iframeUrl: process.env.NEXT_PUBLIC_REVIEWS_IFRAME_URL ?? "",
    // Link to the Google Business Profile / Maps listing.
    profileUrl: process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL || GOOGLE_PROFILE_URL,
    // Direct "write a review" link (https://search.google.com/local/writereview?placeid=...).
    writeReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || GOOGLE_PROFILE_URL,
  },
} as const;

export const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/#about", label: "About" },
] as const;
