import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { img } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: ["og-image.jpg", ...["b2-club.jpg", "masterplan.jpg", "v267e.jpg", "v450w.jpg", "fp267e.jpg", "b2-poolwide.jpg"].map((f) => img(f).slice(1))].map(
        (p) => `${SITE_URL}/${p}`,
      ),
    },
  ];
}
