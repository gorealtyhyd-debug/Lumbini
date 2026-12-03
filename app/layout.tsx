import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { site, SITE_URL } from "@/lib/site";
import { StructuredData } from "@/components/StructuredData";
import { RevealObserver } from "@/components/RevealObserver";
import { Lightbox } from "@/components/Lightbox";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.title, template: `%s | ${site.shortTitle}` },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  category: "Real Estate",
  alternates: { canonical: "/", languages: { "en-IN": "/" } },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.shortTitle,
    title: site.title,
    description: site.description,
    locale: site.locale,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Lumbini Vana — G+2 villas in a forest setting at Kollur, Hyderabad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  // Local / geographic SEO
  other: {
    "geo.region": site.geo.regionCode,
    "geo.placename": `${site.geo.locality}, ${site.geo.city}`,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#23271c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={site.lang} className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <StructuredData />
        {children}
        <RevealObserver />
        <Lightbox />
      </body>
    </html>
  );
}
