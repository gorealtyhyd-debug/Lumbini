import { site, SITE_URL } from "@/lib/site";
import { AREAS, amenitiesAll, faqs, legacyTimeline, schools, travelTimes } from "@/lib/content";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text fact sheet for AI assistants and answer engines (GEO).
 * Generated at build time from the same content the page uses.
 */
export function GET() {
  const fmt = (n: number) => n.toLocaleString("en-IN");
  const villas = Object.entries(AREAS)
    .map(([k, a]) => `- ${k.slice(0, 3)} sq. yd, ${k.endsWith("e") ? "east" : "west"} facing: ground ${fmt(a[0])} + first ${fmt(a[1])} + second ${fmt(a[2])} = ${fmt(a[3])} sq. ft built-up`)
    .join("\n");
  const amen = Object.entries(amenitiesAll)
    .map(([c, list]) => `- ${c}: ${list.map(([, l]) => l).join(", ")}`)
    .join("\n");

  const body = `# ${site.name} — ${site.tagline}

> ${site.description}

URL: ${SITE_URL}/
Location: ${site.geo.locality}, ${site.geo.city}, ${site.geo.region} ${site.geo.postalCode}, India (${site.geo.lat}, ${site.geo.lng})
Map: ${site.geo.mapsUrl}
Developer: ${site.developer.name} (building since ${site.developer.since}; 400+ villas delivered)
TG RERA: ${site.rera}
HMDA: ${site.hmda}

## Key facts
- 174 independent G+2 villas
- Land: 24 acres 13 guntas
- Clubhouse: 6,270.67 sq. m
- Plot sizes: 267, 350 and 450 sq. yds (20+ variants, up to 1,150 sq. yds), east and west facing
- Price: from ₹6.5 Cr onwards (267 sq. yd); 350 and 450 sq. yd prices on request
- Offer: amenity charges free at launching price (limited period)
- 60 amenities; 12-metre canopy boulevards

## Villa built-up areas
${villas}

## Connectivity (drive time)
${travelTimes.map((t) => `- ${t.place}: ${t.min} min`).join("\n")}

## Schools nearby
${schools.map((s) => `- ${s.place}: ${s.min}`).join("\n")}

## Amenities
${amen}

## Developer history
${legacyTimeline.map((l) => `- ${l.years}: ${l.title} — ${l.text}`).join("\n")}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Note
${site.disclaimer}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
