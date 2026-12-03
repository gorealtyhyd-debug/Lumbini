import { site, SITE_URL } from "@/lib/site";
import { AREAS, amenitiesAll, faqs, img, travelTimes } from "@/lib/content";

/**
 * schema.org JSON-LD for search engines and AI answer engines (GEO).
 * Rendered once in the root layout as a single @graph.
 */
export function StructuredData() {
  const url = `${SITE_URL}/`;
  const abs = (p: string) => `${SITE_URL}${p}`;
  const placeId = `${url}#community`;

  const address = {
    "@type": "PostalAddress",
    streetAddress: "Kollur",
    addressLocality: site.geo.city,
    addressRegion: site.geo.region,
    postalCode: site.geo.postalCode,
    addressCountry: site.geo.country,
  };
  const geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };

  const amenityFeature = Object.values(amenitiesAll)
    .flat()
    .map(([, name]) => ({ "@type": "LocationFeatureSpecification", name, value: true }));

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${url}#website`,
      url,
      name: site.shortTitle,
      inLanguage: site.lang,
      description: site.description,
    },
    {
      "@type": "GatedResidenceCommunity",
      "@id": placeId,
      name: site.name,
      alternateName: `${site.name} — ${site.tagline}`,
      description: site.description,
      url,
      image: [abs(site.ogImage), abs(img("b2-club.jpg")), abs(img("masterplan.jpg")), abs(img("v450w.jpg"))],
      address,
      geo,
      hasMap: site.geo.mapsUrl,
      containedInPlace: { "@type": "City", name: "Hyderabad", address: { "@type": "PostalAddress", addressRegion: site.geo.region, addressCountry: "IN" } },
      amenityFeature,
      numberOfAccommodationUnits: 174,
      additionalProperty: [
        { "@type": "PropertyValue", name: "Land area", value: "24 acres 13 guntas" },
        { "@type": "PropertyValue", name: "Clubhouse area", value: 6270.67, unitText: "sq. m" },
        { "@type": "PropertyValue", name: "Villa type", value: "Independent G+2 villas" },
        { "@type": "PropertyValue", name: "Plot sizes", value: "267, 350 and 450 sq. yds (up to 1,150 sq. yds)" },
        { "@type": "PropertyValue", name: "Developer", value: `${site.developer.name} (since ${site.developer.since})` },
        { "@type": "PropertyValue", name: "TG RERA registration", value: site.rera },
        { "@type": "PropertyValue", name: "HMDA approval", value: site.hmda },
        ...travelTimes.map((t) => ({ "@type": "PropertyValue", name: `Drive to ${t.place}`, value: Number(t.min), unitText: "minutes" })),
      ],
    },
    ...Object.entries(AREAS).map(([key, a]) => ({
      "@type": "SingleFamilyResidence",
      "@id": `${url}#villa-${key}`,
      name: `${site.name} ${key.slice(0, 3)} sq. yd ${key.endsWith("e") ? "east" : "west"}-facing G+2 villa`,
      containedInPlace: { "@id": placeId },
      floorSize: { "@type": "QuantitativeValue", value: a[3], unitCode: "FTK", unitText: "sq. ft" },
      numberOfRooms: undefined,
      address,
    })),
    {
      "@type": "RealEstateListing",
      "@id": `${url}#listing`,
      url,
      name: site.title,
      description: site.description,
      inLanguage: site.lang,
      about: { "@id": placeId },
      image: abs(site.ogImage),
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: site.priceFrom,
        offerCount: 174,
        availability: "https://schema.org/InStock",
        itemOffered: { "@id": placeId },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [{ "@type": "ListItem", position: 1, name: site.name, item: url }],
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
