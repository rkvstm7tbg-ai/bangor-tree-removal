export const site = {
  name: "Bangor Tree Removal",
  domain: "bangortreeremoval.com",
  url: "https://bangortreeremoval.com",
  tagline: "Tree removal, trimming, and storm cleanup across Greater Bangor",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "207-690-5298",
  phoneTel: process.env.NEXT_PUBLIC_PHONE_TEL?.trim() || "2076905298",
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim() || "mrpkyvow",
  formspreeEndpoint: "https://formspree.io/f/mrpkyvow",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "bangortree@gmail.com",
  locality: "Bangor",
  region: "ME",
  regionName: "Maine",
  county: "Penobscot County",
} as const;

export function telHref() {
  return `tel:${site.phoneTel}`;
}

export function formspreeAction() {
  if (site.formspreeId && site.formspreeId !== "mrpkyvow") {
    return `https://formspree.io/f/${site.formspreeId}`;
  }
  return site.formspreeEndpoint;
}

export const nav = [
  { href: "/tree-removal-bangor", label: "Tree Removal" },
  { href: "/tree-trimming-bangor", label: "Trimming" },
  { href: "/stump-grinding-bangor", label: "Stump Grinding" },
  { href: "/emergency-tree-service-bangor", label: "Storm Damage" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceCities = [
  "Bangor",
  "Brewer",
  "Hampden",
  "Orono",
  "Old Town",
  "Veazie",
  "Hermon",
  "Glenburn",
  "Orrington",
  "Holden",
  "Other Penobscot County town",
] as const;

export const trustSignals = [
  {
    title: "Free Estimates",
    detail: "On-site look at the tree, access, and cleanup before you decide.",
  },
  {
    title: "Licensed & Insured Local Pros",
    detail: "Maine arborist work requires a state license and liability coverage. Always ask to see both.",
  },
  {
    title: "Local Experts",
    detail: "Local tree pros who know Bangor lots, river wind, and Penobscot County trees.",
  },
  {
    title: "Fast Response",
    detail: "Quote requests are answered quickly so hazardous trees do not wait.",
  },
  {
    title: "Fast Local Response",
    detail: "Urgent storm, ice, and wind damage requests for trees on a house, car, or driveway.",
  },
] as const;
