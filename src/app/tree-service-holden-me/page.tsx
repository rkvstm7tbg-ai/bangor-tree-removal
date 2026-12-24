import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Holden ME | Removal, Storm Damage & Lot Clearing",
  description:
    "Tree removal, storm-damage cleanup, and lot clearing in Holden, Maine. Local tree pros for hilly wooded lots, East Holden, and the Route 1A corridor. Free estimates.",
  path: "/tree-service-holden-me",
  absoluteTitle: true,
});

const faqs = [
  {
    question: "Can a lot be cleared for a new home in Holden?",
    answer:
      "Yes. Clearing for new builds can be limited to the house site, driveway, and septic area, or cover a larger area. The local pro walks the lot with you and marks the trees to keep before cutting. Check with the Town of Holden about any permits or shoreland rules that apply.",
  },
  {
    question: "Do hilly lots change how trees are removed in Holden?",
    answer:
      "They can. Slopes affect where equipment can be placed, where wood can be moved, and which direction a tree can safely fall. Trees on slopes may also have roots exposed by runoff. The estimate takes the grade into account.",
  },
  {
    question: "What should I do if a storm drops a tree on my Holden home?",
    answer:
      "Keep everyone out of the damaged area. If the tree is on a power line or service drop, stay clear and contact Versant Power first. Then send photos and describe the damage so a local pro can plan the cleanup as an urgent storm-damage request.",
  },
  {
    question: "Can the wood from clearing be left on site?",
    answer:
      "Often, yes. Logs can usually be cut and stacked where you want them, and brush can be chipped, piled, or hauled depending on the scope. Settle this during the estimate.",
  },
  {
    question: "Who handles trees along Route 1A in Holden?",
    answer:
      "Trees in the road right-of-way are generally public trees, and work along state roads may involve the state as well as the town. Check with the Town of Holden before cutting one. If a tree is on a power line, contact Versant Power.",
  },
  {
    question: "Do you serve Brewer and Orrington too?",
    answer:
      "Yes. Holden borders Brewer and Orrington, and local pros cover both towns for removal, trimming, storm work, and clearing.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-holden-me"
      breadcrumb="Tree Service Holden ME"
      eyebrow="Holden · Penobscot County, ME"
      title="Tree Service in Holden, Maine"
      lead="Holden, east of Brewer, has hilly wooded lots, homes along the Route 1A corridor, and rural parcels in East Holden where new builds often start with clearing. We connect Holden homeowners with independent local tree pros for removal, storm-damage cleanup, and lot clearing."
      photo={photos.sunlitWoods}
      serviceName="Tree Service in Holden, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and lot clearing for homes, wooded lots, and building sites in Holden, Maine."
      areaServed={["Holden, ME", "Brewer, ME", "Orrington, ME", "Eddington, ME", "Dedham, ME"]}
      faqs={faqs}
      faqHeading="Holden tree service questions"
      quoteHeading="Get a free estimate in Holden"
      quoteIntro="Tell us the road, what the trees are doing, and whether the job is removal, storm cleanup, or clearing for a build."
      related={[
        { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
        { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
        { href: "/lot-clearing-bangor", label: "Lot clearing in Bangor and nearby towns" },
        { href: "/eastern-white-pine-removal-bangor", label: "Eastern white pine removal and trimming" },
        { href: "/tree-service-brewer-me", label: "Tree service in Brewer, ME" },
        { href: "/tree-service-orrington-me", label: "Tree service in Orrington, ME" },
        { href: "/maine-tree-guides", label: "Central and Eastern Maine tree guides" },
      ]}
    >
      <h2>Hilly wooded lots east of Brewer</h2>
      <p>
        Holden borders Brewer on the east and is known for rolling, wooded terrain. Many
        homes sit on lots carved out of forest, with tall white pines, spruce, fir, maple,
        oak, and birch close to the house. That setting brings a steady mix of work:
        removing hazard trees near homes, cleaning up storm damage, and clearing land for
        new houses and driveways.
      </p>

      <h2>Neighborhoods and roads in Holden</h2>
      <h3>The Route 1A corridor</h3>
      <p>
        Route 1A runs east from Brewer through Holden toward Ellsworth, and many homes and
        businesses sit along it or on roads branching off it. Properties near the corridor
        range from older homes with mature yard trees to newer houses on wooded lots.
        Traffic on Route 1A matters for staging trucks and chippers, and trees close to
        the road may be in the right-of-way.
      </p>
      <h3>East Holden</h3>
      <p>
        East Holden is more rural, with larger wooded parcels, ponds, and roads leading
        toward Dedham. Requests here often involve clearing for building sites, removing
        storm-damaged trees, and taking down hazard trees near camps and homes. Longer
        driveways and soft roads can affect when heavy equipment can get in.
      </p>
      <h3>Toward Brewer and Orrington</h3>
      <p>
        The western side of Holden borders <Link href="/tree-service-brewer-me">Brewer</Link>,
        where lots are more compact, and{" "}
        <Link href="/tree-service-orrington-me">Orrington</Link> lies to the south. Near
        ponds and streams, shoreland zoning may limit tree cutting, so check with the town
        before clearing close to the water.
      </p>

      <h2>Local tree problems in Holden</h2>
      <ul>
        <li>
          <strong>Tall pines near homes.</strong> Eastern white pines left standing when a
          lot was built can grow over roofs and lose large limbs in storms. See the{" "}
          <Link href="/eastern-white-pine-removal-bangor">eastern white pine guide</Link>.
        </li>
        <li>
          <strong>Storm blowdowns.</strong> Wind, wet snow, and ice bring down trees across
          driveways and onto houses and outbuildings.
        </li>
        <li>
          <strong>Slopes and runoff.</strong> On hilly lots, runoff can wash soil from
          around roots, and slopes limit equipment placement.
        </li>
        <li>
          <strong>Trees left from construction.</strong> Trees damaged during building,
          with cut roots or trunk wounds, can decline over the following years.
        </li>
      </ul>

      <h2>Tree work Holden homeowners ask about most</h2>
      <ul>
        <li>
          <Link href="/lot-clearing-bangor">Lot clearing for new builds</Link>, including
          house sites, driveways, and septic areas, with trees to keep marked in advance.
        </li>
        <li>
          <Link href="/emergency-tree-service-bangor">Storm-damage cleanup</Link> for trees
          on homes, vehicles, and driveways.
        </li>
        <li>
          <Link href="/tree-removal-bangor">Removal of hazard trees</Link> on wooded lots,
          with felling where there is room and rigging near structures.
        </li>
      </ul>

      <aside className="mt-8 rounded-xl border border-line bg-paper p-5">
        <h2 className="!mt-0">Who handles what in Holden</h2>
        <ul>
          <li>
            <strong>Power lines and service drops:</strong> Versant Power handles trees
            and limbs on or near its lines. Stay clear and contact the utility first.
          </li>
          <li>
            <strong>Roadside and public trees:</strong> Trees in the road right-of-way or
            on town land are generally the municipality&apos;s responsibility. Check with
            the Town of Holden before cutting.
          </li>
          <li>
            <strong>Shoreland areas:</strong> Cutting near ponds, streams, and wetlands may
            be limited by shoreland zoning. Ask the town first.
          </li>
          <li>
            <strong>Neighbor&apos;s overhanging limbs:</strong> In general, you may trim
            limbs that cross onto your property back to the property line, as long as the
            work does not damage the tree.
          </li>
        </ul>
      </aside>

      <h2>Preparing a wooded Holden lot for building</h2>
      <p>
        Clearing for a new home is more than cutting everything down. A good plan starts
        with the building footprint, driveway route, well, and septic area, then decides
        which trees around them are worth saving for shade, privacy, or wind protection.
        Trees left too close to excavation can suffer root damage and become hazards
        later, so it helps to decide early which ones stay. On hilly lots, drainage and
        erosion matter too, and leaving some trees and vegetation on slopes can help hold
        soil. Stumps in the building area may need to be ground or removed before
        construction. Before clearing, check with the Town of Holden about permits and
        any shoreland rules if the lot is near a pond, stream, or wetland.
      </p>
      <h2>Estimates in Holden</h2>
      <p>
        Estimates are free. A local tree pro walks the property, looks at the trees,
        slopes, access, and drop zones, and explains the scope and cleanup. Bangor Tree
        Removal connects Holden homeowners with independent local tree pros. For more on
        local species, browse the{" "}
        <Link href="/maine-tree-guides">Central and Eastern Maine tree guides</Link>. Photos of the lot, the planned house site, and any trees you hope to keep help the local pro prepare before visiting.
        </p>
    </LocalPage>
  );
}
