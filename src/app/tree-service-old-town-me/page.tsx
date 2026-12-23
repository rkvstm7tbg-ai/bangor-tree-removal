import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Old Town ME",
  description:
    "Tree removal, trimming, stump grinding, and storm cleanup in Old Town, Maine, including Marsh Island and river neighborhoods. Free estimates.",
  path: "/tree-service-old-town-me",
});

const faqs = [
  {
    question: "Does wet ground change how a tree is removed?",
    answer: "It can. Saturated soil after snowmelt can weaken the root plate of a leaning tree, and soft lawns limit where heavy equipment can go. A local pro looks at the soil and access during the estimate and plans the removal around them.",
  },
  {
    question: "Do you work on Marsh Island?",
    answer: "Yes. Marsh Island and the surrounding Old Town neighborhoods are part of the regular service area for removal, trimming, stump grinding, and storm cleanup.",
  },
  {
    question: "Can you remove a tree that could reach the road?",
    answer: "Yes. Trees near roads are taken down in a controlled way, usually in sections, so nothing falls into traffic. If a tree is on a utility line, the utility should be contacted first.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-old-town-me"
      breadcrumb="Tree Service Old Town ME"
      eyebrow="Old Town · Penobscot County, ME"
      title="Tree Service in Old Town, Maine"
      lead="Old Town's river and island geography means older trees near water, and saturated soils after spring melt that matter when judging lean and root movement. We connect Old Town homeowners with local tree pros who remove, trim, and clean up trees across town."
      photo={photos.marshIsland}
      serviceName="Tree Service in Old Town, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and lot clearing for homes and lots in Old Town, Maine."
      areaServed={["Old Town, ME","Orono, ME","Milford, ME","Bradley, ME"]}
      faqs={faqs}
      faqHeading="Old Town tree service questions"
      quoteHeading="Get a free estimate in Old Town"
      quoteIntro="Tell us the street or island, what the tree is doing, and whether the ground around it stays wet."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
      ]}
    >
        <h2>River and island trees in Old Town</h2>
        <p>
          Old Town is shaped by the Penobscot River, with Marsh Island at its center and
          neighborhoods spread along the water. Many of the older trees here grew up near
          the riverbank, where soils stay wet longer in spring and roots can sit in
          saturated ground. When judging a leaning tree in Old Town, the root plate and
          the soil around it tell as much as the trunk and crown.
        </p>
        <p>
          On island and river streets, a failed stem can reach a road quickly, so hazardous
          trees close to the street are worth addressing before the next wind or ice event.
          Fall color on Marsh Island is a local favorite, and healthy maples and evergreens
          are worth keeping when pruning can solve the problem.
        </p>
        <h2>Services for Old Town homeowners</h2>
        <ul>
          <li><Link href="/tree-removal-bangor">Tree removal</Link> for leaning, dead, and storm-damaged trees.</li>
          <li><Link href="/tree-trimming-bangor">Tree trimming and pruning</Link> for clearance and crown cleaning.</li>
          <li><Link href="/stump-grinding-bangor">Stump grinding</Link> for old and new stumps.</li>
          <li><Link href="/emergency-tree-service-bangor">Storm-damage tree requests</Link> for trees on homes, cars, and driveways.</li>
          <li><Link href="/lot-clearing-bangor">Lot clearing</Link> for overgrown parcels and edges.</li>
        </ul>
        <h2>Estimates in Old Town</h2>
        <p>
          Estimates are free. A local tree pro looks at the tree, the ground around it,
          targets below, and access for equipment. Local pros also serve neighboring Orono,
          Milford, and Bradley when
          the site is reachable.
        </p>
    </LocalPage>
  );
}
