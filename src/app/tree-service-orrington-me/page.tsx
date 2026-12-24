import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Orrington ME | Tree Removal & Trimming",
  description:
    "Tree removal, trimming, stump grinding, and lot clearing in Orrington, Maine. Local tree pros for Route 15 properties, river-wind exposure, and rural parcels. Free estimates.",
  path: "/tree-service-orrington-me",
  absoluteTitle: true,
});

const faqs = [
  {
    question: "Do river winds affect trees in Orrington?",
    answer:
      "They can. Properties along the Penobscot River and open Route 15 corridor can see stronger winds than sheltered inland lots, and exposed crowns lose limbs first. After a windstorm, look for hanging limbs, new cracks, and changes in lean.",
  },
  {
    question: "Can stumps be ground on rural Orrington properties?",
    answer:
      "Usually, yes. Stump grinding can be added to a removal or booked for older stumps. Access matters on rural parcels: the grinder needs a path to the stump, and rocks, buried debris, or soft ground can slow the work.",
  },
  {
    question: "Can a field edge or woodlot be cleared in Orrington?",
    answer:
      "Yes. Clearing can be selective, keeping healthy trees and removing brush, storm debris, and poor-quality stems. The local pro walks the area with you and marks what stays before cutting.",
  },
  {
    question: "Can I cut trees near the river on my Orrington property?",
    answer:
      "Check first. Maine's shoreland zoning rules can limit tree cutting within a set distance of rivers, streams, and wetlands. Contact the Town of Orrington before clearing near the Penobscot or a stream.",
  },
  {
    question: "Who handles trees along Route 15 in Orrington?",
    answer:
      "Trees in the road right-of-way are generally public trees, and work along state roads may involve the state as well as the town. Check with the Town of Orrington before cutting one. If a tree is on a power line, contact Versant Power.",
  },
  {
    question: "Do you serve Brewer, Hampden, and Holden too?",
    answer:
      "Yes. Local pros cover neighboring Brewer, Holden, and Hampden across the river for removal, trimming, stump grinding, storm work, and clearing.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-orrington-me"
      breadcrumb="Tree Service Orrington ME"
      eyebrow="Orrington · Penobscot County, ME"
      title="Tree Service in Orrington, Maine"
      lead="Orrington stretches south from Brewer along Route 15 and the Penobscot River, with river-wind exposure, village homes, and rural parcels in South Orrington. We connect Orrington homeowners with independent local tree pros for removal, trimming, stump grinding, and clearing."
      photo={photos.marshIsland}
      serviceName="Tree Service in Orrington, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and lot clearing for homes and rural parcels in Orrington, Maine."
      areaServed={["Orrington, ME", "Brewer, ME", "Holden, ME", "Hampden, ME"]}
      faqs={faqs}
      faqHeading="Orrington tree service questions"
      quoteHeading="Get a free estimate in Orrington"
      quoteIntro="Tell us the road, what the trees are doing, and whether the job is one tree, stumps, or clearing."
      related={[
        { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
        { href: "/stump-grinding-bangor", label: "Stump grinding" },
        { href: "/lot-clearing-bangor", label: "Lot clearing" },
        { href: "/eastern-white-pine-removal-bangor", label: "Eastern white pine removal and trimming" },
        { href: "/tree-service-brewer-me", label: "Tree service in Brewer, ME" },
        { href: "/tree-service-hampden-me", label: "Tree service in Hampden, ME" },
        { href: "/tree-service-holden-me", label: "Tree service in Holden, ME" },
        { href: "/maine-tree-guides", label: "Central and Eastern Maine tree guides" },
      ]}
    >
      <h2>River wind, Route 15, and rural parcels</h2>
      <p>
        Orrington sits on the east side of the Penobscot River, south of Brewer. Route 15
        runs through town along the river corridor, and many homes face open water or
        open fields where wind has a long run. That exposure shows up in the trees: limbs
        break on the windward side, tall pines sway hard in storms, and ice loads exposed
        crowns in winter. Inland and to the south, lots become more rural, with fields,
        woodlots, and longer driveways.
      </p>

      <h2>Neighborhoods and roads in Orrington</h2>
      <h3>Route 15 and the river corridor</h3>
      <p>
        Along Route 15 and the roads near the river, properties include older homes with
        mature maples, oaks, and pines, plus newer houses set among trees. Work here often
        involves removing storm-damaged trees, pruning limbs away from roofs, and grinding
        stumps in established yards. Because Route 15 is a busy road, staging a truck and
        chipper safely is part of planning any job close to it.
      </p>
      <h3>South Orrington</h3>
      <p>
        South Orrington is more rural, with larger parcels, fields, and wooded land. Common
        requests include clearing overgrown edges, removing trees damaged by storms in
        wooded areas, and taking down hazard trees near houses, barns, and driveways. With
        more open space, many trees can be felled in a controlled direction, which can
        simplify the job.
      </p>
      <h3>Toward Brewer and Holden</h3>
      <p>
        The northern part of Orrington borders <Link href="/tree-service-brewer-me">Brewer</Link>,
        and <Link href="/tree-service-holden-me">Holden</Link> lies to the east. Across the
        river, <Link href="/tree-service-hampden-me">Hampden</Link> has similar larger
        lots and field-to-woods edges.
      </p>

      <h2>Local tree problems in Orrington</h2>
      <ul>
        <li>
          <strong>Wind off the river.</strong> Exposed crowns lose limbs first, and
          hanging limbs after a storm should be left alone until a pro can assess them.
        </li>
        <li>
          <strong>Tall white pines.</strong> Pines on open sites can lose large limbs or
          blow over in strong wind, snow, and ice. See the{" "}
          <Link href="/eastern-white-pine-removal-bangor">eastern white pine guide</Link>.
        </li>
        <li>
          <strong>Old stumps.</strong> Stumps left from earlier removals or storm cleanup
          get in the way of mowing and can sprout new growth.
        </li>
        <li>
          <strong>Overgrown field edges.</strong> Edges between fields and woods fill in
          with brush and young trees over time.
        </li>
      </ul>

      <h2>Tree work Orrington homeowners ask about most</h2>
      <ul>
        <li>
          <Link href="/tree-removal-bangor">Removal of storm-damaged and hazardous trees</Link>{" "}
          near homes, barns, and driveways.
        </li>
        <li>
          <Link href="/stump-grinding-bangor">Stump grinding</Link> for single stumps or
          several stumps across a rural property.
        </li>
        <li>
          <Link href="/lot-clearing-bangor">Clearing</Link> of field edges, building
          sites, and overgrown parcels.
        </li>
      </ul>

      <aside className="mt-8 rounded-xl border border-line bg-paper p-5">
        <h2 className="!mt-0">Who handles what in Orrington</h2>
        <ul>
          <li>
            <strong>Power lines and service drops:</strong> Versant Power handles trees
            and limbs on or near its lines. Stay clear and contact the utility first.
          </li>
          <li>
            <strong>Roadside and public trees:</strong> Trees in the road right-of-way or
            on town land are generally the municipality&apos;s responsibility. Check with
            the Town of Orrington before cutting.
          </li>
          <li>
            <strong>Riverbank trees:</strong> Shoreland zoning may limit cutting near the
            Penobscot. Ask the town before clearing along the bank.
          </li>
          <li>
            <strong>Neighbor&apos;s overhanging limbs:</strong> In general, you may trim
            limbs that cross onto your property back to the property line, as long as the
            work does not damage the tree.
          </li>
        </ul>
      </aside>

      <h2>Storm damage and seasonal planning in Orrington</h2>
      <p>
        Wind and ice storms are the most common reason Orrington homeowners look closely
        at their trees. After a storm, check for limbs hanging in the crown, splits where
        large branches meet the trunk, and trees that have started to lean. Stay away
        from anything touching a power line and contact Versant Power. For planned work,
        fall and winter can be convenient for removals, and frozen ground helps protect
        lawns and driveways from ruts. Spring mud season can make rural driveways soft,
        so mention road conditions when booking. If you want logs left for firewood or
        stumps ground after removal, say so during the estimate so the scope and price
        reflect it. Photos of the tree and what surrounds it help a local pro prepare
        before the visit.
      </p>
      <h2>Estimates in Orrington</h2>
      <p>
        Estimates are free. A local tree pro walks the property, looks at the trees,
        access, and drop zones, and explains the scope and cleanup. Bangor Tree Removal
        connects Orrington homeowners with independent local tree pros. For more on local
        species, browse the{" "}
        <Link href="/maine-tree-guides">Central and Eastern Maine tree guides</Link>. If the property includes a stretch of riverbank, mention it, since shoreland rules may apply to trees close to the water.
        </p>
    </LocalPage>
  );
}
