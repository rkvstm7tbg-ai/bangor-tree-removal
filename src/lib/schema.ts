import { site } from "@/lib/site";

const areaServed = [
  "Bangor, ME",
  "Brewer, ME",
  "Hampden, ME",
  "Orono, ME",
  "Old Town, ME",
  "Veazie, ME",
  "Hermon, ME",
  "Glenburn, ME",
  "Penobscot County, ME",
];

export function localBusinessSchema() {
  const telephone = site.phoneDisplay;

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description:
      "Tree removal, tree trimming, stump grinding, emergency storm tree service, and lot clearing in Bangor, Maine and surrounding Penobscot County towns.",
    ...(telephone ? { telephone } : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: "US",
    },
    areaServed: areaServed.map((name) => ({
      "@type": "City",
      name,
    })),
    priceRange: "$$",
    knowsAbout: [
      "Tree removal",
      "Tree trimming and pruning",
      "Stump grinding",
      "Emergency tree service",
      "Lot clearing",
    ],
  };
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
    serviceType: name,
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  };
}
