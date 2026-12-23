import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Brewer ME",
  description:
    "Tree removal, trimming, stump grinding, and storm cleanup in Brewer, Maine. Free estimates for compact river-side lots across the Penobscot from Bangor.",
  path: "/tree-service-brewer-me",
});

const faqs = [
  {
    question: "Can a large tree be removed on a small Brewer lot?",
    answer: "Usually yes. On compact lots the tree is often climbed or lifted and taken down in sections, with pieces lowered on ropes into a clear drop zone instead of felled whole. The estimate covers rigging, access for the chipper, and cleanup.",
  },
  {
    question: "Do you handle storm-damaged trees in Brewer?",
    answer: "Yes. Limbs or whole trees on a house, car, or driveway after wind or ice are treated as priority calls. If the tree is touching a power line, stay clear and contact Versant Power first.",
  },
  {
    question: "Do you grind stumps in Brewer?",
    answer: "Yes. Stump grinding can be added to a removal or booked for stumps left from earlier work, so the lawn can be mowed and the spot replanted.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-brewer-me"
      breadcrumb="Tree Service Brewer ME"
      eyebrow="Brewer · Penobscot County, ME"
      title="Tree Service in Brewer, Maine"
      lead="Brewer sits across the Penobscot River from Bangor, and wind off the river finds exposed crowns first. We connect Brewer homeowners with local tree pros who remove, trim, and clean up trees on compact residential lots with careful sectional work."
      photo={photos.acadiaLakeshore}
      serviceName="Tree Service in Brewer, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and lot clearing for homes in Brewer, Maine."
      areaServed={["Brewer, ME","Bangor, ME","Holden, ME","Eddington, ME"]}
      faqs={faqs}
      faqHeading="Brewer tree service questions"
      quoteHeading="Get a free estimate in Brewer"
      quoteIntro="Tell us the street or neighborhood, what the tree is doing, and whether it is close to the house, a line, or a neighbor's fence."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
      ]}
    >
        <h2>Tree work on Brewer&apos;s river-side lots</h2>
        <p>
          Brewer&apos;s older neighborhoods near the Penobscot have mature maples, oaks, and pines growing close to houses,
          garages, and property lines. When a tree on one of these lots starts to lean,
          split, or drop dead limbs, there is rarely room to fell it in one piece. Most
          removals here are planned around rigging: climbers take the crown apart from the
          top down and lower sections into whatever open space the yard allows.
        </p>
        <p>
          Wind coming off the river and ice loading in winter are the two most common
          reasons Brewer homeowners call. Exposed crowns on the river side of town lose
          limbs first, and a limb that lands on a roof or blocks a driveway turns a routine
          trim into an urgent call.
        </p>
        <h2>Services for Brewer homeowners</h2>
        <ul>
          <li><Link href="/tree-removal-bangor">Tree removal</Link> for dead, leaning, storm-split, and hazardous trees.</li>
          <li><Link href="/tree-trimming-bangor">Tree trimming and pruning</Link> for roof, driveway, and sidewalk clearance.</li>
          <li><Link href="/stump-grinding-bangor">Stump grinding</Link> so the yard can be mowed and replanted.</li>
          <li><Link href="/emergency-tree-service-bangor">Storm-damage tree requests</Link> after wind, ice, and snow.</li>
          <li><Link href="/lot-clearing-bangor">Lot clearing</Link> for overgrown edges and building sites.</li>
        </ul>
        <h2>Estimates in Brewer</h2>
        <p>
          A free estimate looks at the tree&apos;s condition, what sits under it, and how
          equipment reaches the yard. You get a clear scope of the work, how debris will be
          handled, and whether stump grinding is included. Brewer is minutes from Bangor
          across the river, and local pros also serve nearby Holden and Eddington when the site is
          reachable.
        </p>
    </LocalPage>
  );
}
