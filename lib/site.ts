/**
 * Site-wide settings used by metadata, structured data, sitemap and robots.
 * Set NEXT_PUBLIC_SITE_URL in `.env.production` to the real domain before building,
 * e.g. NEXT_PUBLIC_SITE_URL=https://www.your-domain.in
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com").replace(/\/$/, "");

export const site = {
  name: "Lumbini Vana",
  tagline: "Forest of Tranquility",
  title: "Lumbini Vana Kollur — G+2 Luxury Villas in Hyderabad from ₹6.5 Cr",
  shortTitle: "Lumbini Vana, Kollur Hyderabad",
  description:
    "Lumbini Vana by Lumbini Constructions — 174 independent G+2 villas on 24 acres 13 guntas at Kollur, Hyderabad, 2.5 min from ORR Exit 2. 267, 350 & 450 sq. yd plots, 6,270.67 sq. m clubhouse, 60 amenities. Villas from ₹6.5 Cr. TG RERA P01100011057.",
  keywords: [
    "Lumbini Vana",
    "Lumbini Vana Kollur",
    "villas in Kollur",
    "villas in Kollur Hyderabad",
    "G+2 villas Hyderabad",
    "luxury villas near ORR Exit 2",
    "gated community villas Hyderabad",
    "villas near Kokapet",
    "independent villas West Hyderabad",
    "267 sq yd villas",
    "350 sq yd villas",
    "450 sq yd villas",
    "Lumbini Constructions",
    "TG RERA P01100011057",
  ],
  locale: "en_IN",
  lang: "en-IN",
  rera: "P01100011057",
  hmda: "004700/HMDA/01393/SWDL/SKP2/2025",
  geo: {
    lat: 17.4339383,
    lng: 78.2503645,
    locality: "Kollur",
    city: "Hyderabad",
    district: "Sangareddy",
    region: "Telangana",
    regionCode: "IN-TG",
    postalCode: "502300",
    country: "IN",
    mapsUrl: "https://maps.app.goo.gl/gMuZdv2ZwYUHb3mV9",
    embedUrl: "https://maps.google.com/maps?q=17.4339383,78.2503645&z=15&output=embed",
  },
  developer: {
    name: "Lumbini Constructions",
    since: 1985,
    office: "Plot No. 88, Lumbini Avenue, Gachibowli, Hyderabad – 500 032",
  },
  priceFrom: 65000000, // INR — ₹6.5 Cr onwards
  disclaimer:
    "Disclaimer: This website is meant only for information purposes. It should not be considered/ claimed as an official site. This website belongs to authorized channel partner.",
  ogImage: "/og-image.jpg",
} as const;
