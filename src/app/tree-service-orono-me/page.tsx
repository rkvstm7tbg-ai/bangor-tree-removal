import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Orono ME",
  description:
    "Tree removal, trimming, and storm cleanup in Orono, Maine near the University of Maine, downtown, and the Stillwater River. Free estimates for homeowners and landlords.",
  path: "/tree-service-orono-me",
});

const faqs = [
  {
    question: "Do you work for landlords and property managers in Orono?",
    answer:
      "Yes. Rental properties near campus often need cracked or dead limbs cleared from over parking areas, walkways, and tenant entries. Send the property address and what you are seeing, and a local pro can arrange a time to look at it.",
  },
  {
    question: "Can several Orono rental properties be quoted in one visit?",
    answer:
      "Often, yes. If you manage more than one property, list each address and the trees at each one on the form. A local pro can usually plan a single visit that covers them together, which makes scheduling and cleanup easier.",
  },
  {
    question: "When is the best time to schedule tree work at an Orono rental?",
    answer:
      "Many landlords prefer the stretches between semesters, such as winter break or late summer, when parking is lighter and fewer tenants are coming and going. Hazardous limbs over entries or parking should not wait for a break, though. Mention your preferred window on the form.",
  },
  {
    question: "Can you work on streets with limited parking during the school year?",
    answer:
      "Usually. Tell us about parking, narrow driveways, or shared access when you request the estimate so the truck and chipper can be staged without blocking neighbors.",
  },
  {
    question: "What does the Orono Tree Board say about emerald ash borer?",
    answer:
      "The Orono Tree Board has asked residents to monitor ash trees on their property and to be careful not to move firewood that could carry pests. If an ash on your lot is thinning or dying, have it assessed. Ash on town property is the town's to manage.",
  },
  {
    question: "Who handles a tree between the sidewalk and the road in Orono?",
    answer:
      "Trees in the town right-of-way are generally public trees. Contact the Town of Orono before anyone prunes or removes one. Trees rooted on private property are the owner's responsibility.",
  },
  {
    question: "Do you serve Old Town and Veazie too?",
    answer:
      "Yes. Orono sits between Veazie and Old Town along the river, and local pros cover both towns for removal, trimming, stump grinding, and storm work.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-orono-me"
      breadcrumb="Tree Service Orono ME"
      eyebrow="Orono · Penobscot County, ME"
      title="Tree Service in Orono, Maine"
      lead="From homes and rentals near the University of Maine to wooded streets toward the Stillwater, Orono trees often hang over parking, entries, and sidewalks. We connect Orono homeowners and landlords with independent local tree pros who remove and trim them with care for tight access."
      photo={photos.sunlitWoods}
      serviceName="Tree Service in Orono, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and hazardous ash removal for homes, rentals, and lots in Orono, Maine."
      areaServed={["Orono, ME", "Old Town, ME", "Veazie, ME", "Bangor, ME"]}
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
        { href: "/tree-service-veazie-me", label: "Tree service in Veazie, ME" },
        { href: "/tree-service-old-town-me", label: "Tree service in Old Town, ME" },
        { href: "/maine-tree-guides", label: "Central and Eastern Maine tree guides" },
      ]}
    >
      <h2>Trees around campus, rentals, and the Stillwater</h2>
      <p>
        Orono is built around the University of Maine and the rivers that meet there.
        Close to campus, many houses have been converted to rentals, and the trees on
        those lots shade parking areas, walkways, and entries used every day. Landlords
        tend to ask for help when a limb cracks over a parking spot or dead wood starts
        dropping on tenants&apos; cars. Further out, toward the Stillwater River and the
        wooded edges of town, lots are larger and the trees are taller, so removals are
        more about reach and drop zones than tight clearances.
      </p>
      <p>
        Access can be the deciding factor on student-rental streets during the school
        year, when parking is full and driveways are shared. A good pro plans staging
        before arriving so the work does not block neighbors.
      </p>

      <h2>Neighborhoods and roads in Orono</h2>
      <h3>Campus-area rentals</h3>
      <p>
        The streets closest to the University of Maine, including parts of College Avenue,
        Park Street, and the side streets off them, mix owner-occupied homes with rentals
        that have paved parking areas and multiple entries. Trees on these lots are often
        mature and were planted long before the properties became rentals. The usual
        concerns are dead limbs over parking, branches rubbing roofs, and roots lifting
        walkways. Because tenants, visitors, and parked cars are often nearby, work areas
        need to be kept clear while the job is underway.
      </p>
      <h3>Downtown Orono</h3>
      <p>
        Around downtown and Mill Street, buildings, sidewalks, and street parking leave
        little room to work. Trees close to buildings are usually climbed and dismantled in
        sections. Street trees along downtown sidewalks are generally the town&apos;s to
        manage, so it is worth confirming whether a tree is on private property or in the
        right-of-way before scheduling anything.
      </p>
      <h3>The Stillwater side and wooded edges</h3>
      <p>
        On the Stillwater side of town and along the wooded edges toward Old Town and the
        rural roads, properties are larger and often backed by mixed woods of pine, spruce,
        maple, and birch. Requests here include removing tall pines near houses, clearing
        storm blowdowns along driveways, and trimming back wooded edges. South of Orono,
        the small town of <Link href="/tree-service-veazie-me">Veazie</Link> sits between
        Orono and Bangor, and <Link href="/tree-service-old-town-me">Old Town</Link> lies
        just to the north.
      </p>

      <h2>Local tree problems in Orono</h2>
      <ul>
        <li>
          <strong>Limbs over parking and entries.</strong> On rental lots, a cracked or
          hanging limb over a parking space or walkway is a safety issue for tenants. These
          are good candidates for prompt pruning or removal.
        </li>
        <li>
          <strong>Storm and ice damage.</strong> Wet snow and ice can split co-dominant
          stems on maples and bring down pine limbs. After a storm, check for hanging
          branches before walking or parking underneath.
        </li>
        <li>
          <strong>Ash trees.</strong> The Orono Tree Board has encouraged residents to watch
          ash trees on private property and to avoid moving firewood that could spread
          emerald ash borer. Emerald ash borer has been found in the Bangor area, so a
          thinning ash deserves a closer look. See{" "}
          <Link href="/hazardous-ash-tree-removal-bangor">hazardous ash tree removal</Link>{" "}
          for warning signs.
        </li>
        <li>
          <strong>Old stumps.</strong> Stumps left from earlier removals are common in older
          yards and rental lots, and grinding them makes mowing and snow clearing easier.
        </li>
      </ul>

      <h2>Tree work Orono owners ask about most</h2>
      <ul>
        <li>
          <Link href="/tree-trimming-bangor">Clearance pruning</Link> over parking areas,
          walkways, and tenant entries on campus-area rentals.
        </li>
        <li>
          <Link href="/tree-removal-bangor">Removal of hazardous trees</Link> close to
          buildings, with rigging where there is no room to fell.
        </li>
        <li>
          Multi-property visits for landlords, with each address listed on one estimate
          request so the work can be planned together.
        </li>
      </ul>

      <aside className="mt-8 rounded-xl border border-line bg-paper p-5">
        <h2 className="!mt-0">Who handles what in Orono</h2>
        <ul>
          <li>
            <strong>Power lines and service drops:</strong> Versant Power handles trees and
            limbs on or near its lines. Stay clear and contact the utility first if a tree
            is touching a wire.
          </li>
          <li>
            <strong>Street and public trees:</strong> Trees in the town right-of-way, parks,
            and natural areas are managed by the town. The Orono Tree Board advises on
            public trees and ash issues. Contact the Town of Orono before any cutting.
          </li>
          <li>
            <strong>Neighbor&apos;s overhanging limbs:</strong> In general, you may trim
            limbs that cross onto your property back to the property line, provided the work
            does not harm the tree. For rentals, the property owner should approve the work.
          </li>
          <li>
            <strong>Private yard trees:</strong> Trees rooted on private lots are the
            owner&apos;s responsibility and are the work local tree pros handle.
          </li>
        </ul>
      </aside>

      <h2>Planning tree work around the Orono calendar</h2>
      <p>
        Orono&apos;s rhythm follows the university year. Streets near campus are busiest
        when students arrive in late summer and during move-out in spring, and parking is
        tightest then. Landlords who schedule routine pruning, deadwood removal, or stump
        grinding during winter break or the quieter part of summer often find access
        easier and disruption to tenants lower. Between visits, tenants can report cracked
        limbs, new lean, or storm damage with photos, so owners who live elsewhere know
        what is happening at the property. Hazardous limbs over walkways and entries
        should be handled promptly regardless of the calendar.
      </p>
      <h2>Getting an estimate in Orono</h2>
      <p>
        Estimates are free. A local tree pro looks at the tree, the targets under it,
        and access for equipment, then gives you a written scope. If you manage more than
        one property, list each address on the form so the visit can cover them together.
        For more on local species, see the{" "}
        <Link href="/maine-tree-guides">Central and Eastern Maine tree guides</Link>. Under icy branches, keep tenants and visitors away and mark off the area until it can be assessed.
        </p>
      <p>Landlords should also confirm who will be on site to approve the work and point out parking limits, shared driveways, and tenant vehicles before the crew arrives.</p>
    </LocalPage>
  );
}
