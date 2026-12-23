import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Orono ME",
  description:
    "Tree removal, trimming, and storm cleanup in Orono, Maine near the University of Maine and the Stillwater River. Free estimates for homeowners and landlords.",
  path: "/tree-service-orono-me",
});

const faqs = [
  {
    question: "Do you work for landlords and property managers in Orono?",
    answer: "Yes. Rental properties near campus often need cracked or dead limbs cleared from over parking areas, walkways, and tenant entries. Send the property address and what you are seeing, and a local pro can arrange a time to look at it.",
  },
  {
    question: "Can you work on streets with limited parking during the school year?",
    answer: "Usually. Tell us about parking, narrow driveways, or shared access when you request the estimate so the truck and chipper can be staged without blocking neighbors.",
  },
  {
    question: "Do you serve Old Town and Veazie too?",
    answer: "Yes. Orono sits between Veazie and Old Town along the river, and local pros cover both towns for removal, trimming, stump grinding, and storm work.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-orono-me"
      breadcrumb="Tree Service Orono ME"
      eyebrow="Orono · Penobscot County, ME"
      title="Tree Service in Orono, Maine"
      lead="From homes and rentals near the University of Maine to wooded streets toward the Stillwater, Orono trees often hang over parking, entries, and sidewalks. We connect Orono homeowners and landlords with local tree pros who remove and trim them with care for tight access."
      photo={photos.sunlitWoods}
      serviceName="Tree Service in Orono, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and hazardous ash removal for homes, rentals, and lots in Orono, Maine."
      areaServed={["Orono, ME","Old Town, ME","Veazie, ME","Bangor, ME"]}
      faqs={faqs}
      faqHeading="Orono tree service questions"
      quoteHeading="Get a free estimate in Orono"
      quoteIntro="Homeowners and landlords: tell us the street, what the tree is doing, and whether parking or access is limited."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
    { href: "/hazardous-ash-tree-removal-bangor", label: "Hazardous ash tree removal" },
      ]}
    >
        <h2>Trees around campus, rentals, and the Stillwater</h2>
        <p>
          Orono is built around the University of Maine and the rivers that meet there.
          Close to campus, many houses have been converted to rentals, and the trees on
          those lots shade parking areas, walkways, and entries used every day. Landlords
          tend to call when a limb cracks over a parking spot or dead wood starts dropping
          on tenants&apos; cars. Further out, toward the Stillwater River and the wooded
          edges of town, lots are larger and the trees are taller, so removals are more
          about reach and drop zones than tight clearances.
        </p>
        <p>
          Access can be the deciding factor on student-rental streets during the school
          year, when parking is full and driveways are shared. A good pro plans staging
          before the crew arrives so the work does not block neighbors.
        </p>
        <h2>Services for Orono properties</h2>
        <ul>
          <li><Link href="/tree-removal-bangor">Tree removal</Link> for hazardous, dead, and leaning trees near buildings.</li>
          <li><Link href="/tree-trimming-bangor">Crown cleaning and clearance pruning</Link> over roofs, parking, and walkways.</li>
          <li><Link href="/stump-grinding-bangor">Stump grinding</Link> for leftover stumps in lawns and beds.</li>
          <li><Link href="/emergency-tree-service-bangor">Storm-damage tree requests</Link> for storm damage on structures and driveways.</li>
          <li><Link href="/hazardous-ash-tree-removal-bangor">Hazardous ash tree removal</Link> for ash in decline.</li>
        </ul>
        <h2>Getting an estimate in Orono</h2>
        <p>
          Estimates are free. A local tree pro looks at the tree, the targets under it,
          and access for equipment, then gives you a written scope. If you manage more than one property,
          list each address on the form so the visit can cover them together.
        </p>
    </LocalPage>
  );
}
