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
  "Orrington, ME",
  "Holden, ME",
  "Penobscot County, ME",
];

const serviceCatalog = [
  { name: "Tree Removal", path: "/tree-removal-bangor" },
  { name: "Tree Trimming and Pruning", path: "/tree-trimming-bangor" },
  { name: "Stump Grinding", path: "/stump-grinding-bangor" },
  { name: "Storm-Damage Tree Requests", path: "/emergency-tree-service-bangor" },
  { name: "Lot Clearing", path: "/lot-clearing-bangor" },
  { name: "Hazardous Ash Tree Removal", path: "/hazardous-ash-tree-removal-bangor" },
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
      "Bangor Tree Removal is a local referral service that connects homeowners in Bangor, Maine and surrounding Penobscot County towns with independent local tree service professionals for tree removal, tree trimming, stump grinding, storm-damage tree work, and lot clearing.",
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
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/icon.svg`,
      width: 64,
      height: 64,
    },
    image: [
      `${site.url}/images/og-bangor-tree-removal.jpg`,
      `${site.url}/images/hazardous-dead-tree-leaning-home.jpg`,
    ],
    priceRange: "$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tree services in Bangor, ME",
      itemListElement: serviceCatalog.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          url: `${site.url}${service.path}`,
        },
      })),
    },
    knowsAbout: [
      "Tree removal",
      "Tree trimming and pruning",
      "Stump grinding",
      "Storm-damage tree removal",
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
