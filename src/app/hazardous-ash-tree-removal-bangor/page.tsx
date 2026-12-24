import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hazardous Ash Tree Removal Bangor ME",
  description:
    "Hazardous ash tree removal in Bangor, Maine. Bangor EAB detections in 2026, ash identification, warning signs, quarantine and wood-movement guidance, and treat-vs-remove decisions. Free estimates.",
  path: "/hazardous-ash-tree-removal-bangor",
});

const faqs = [
  {
    question: "How do I know if my ash tree has emerald ash borer?",
    answer:
      "Common signs include thinning in the upper canopy, shoots sprouting from the trunk or base, vertical bark splits, S-shaped tunnels under loose bark, D-shaped exit holes, and heavy woodpecker flecking or blonding of the bark. A closer look is the best way to judge how far decline has gone.",
  },
  {
    question: "How do I know if my tree is an ash?",
    answer:
      "Ash trees have opposite branches and buds, compound leaves with several leaflets along a central stalk, and paddle-shaped winged seeds. Mature bark often forms diamond-shaped ridges. Boxelder, walnut, and buckeye are common look-alikes. A photo of the leaves can help a local pro or the city confirm it.",
  },
  {
    question: "When was emerald ash borer found in Bangor?",
    answer:
      "Emerald ash borer was identified in Hermon, on Bangor's western border, in 2023. Bangor's first detection came on May 7, 2026, on the east side of the city near Griffin Road. In July 2026, an infestation was reported in the Capehart neighborhood.",
  },
  {
    question: "Does every ash tree need to be removed?",
    answer:
      "No. A healthy ash away from targets may be monitored or treated by a licensed pesticide applicator. Removal makes more sense when the tree is declining and could hit a house, road, driveway, or frequently used part of the yard.",
  },
  {
    question: "Can I move ash wood or ash firewood from my property?",
    answer:
      "It is best to keep it local. Maine's emerald ash borer quarantine remains in effect and restricts moving ash wood and hardwood firewood out of quarantined areas, and moving infested wood is a main way the beetle spreads. The Maine Forest Service says that for untreated firewood, 10 miles or less is best. When Bangor announced its first detection, the city advised residents not to remove ash wood from where it is cut and to burn or chip it instead.",
  },
  {
    question: "Why are dead ash trees dangerous to remove?",
    answer:
      "Ash wood becomes brittle as the tree dies, so limbs and trunk sections can snap without warning. Dead ash often needs to be taken down in controlled sections rather than climbed the usual way.",
  },
  {
    question: "What affects the cost of removing an ash tree?",
    answer:
      "Price depends on the tree's height and diameter, how brittle it is, its lean, what sits under it, access for equipment, whether it is near power lines, and how wood and brush are handled. Several ash on one property can sometimes be handled together.",
  },
  {
    question: "Can city ash trees be removed by a homeowner's contractor?",
    answer:
      "Ash in the street right-of-way or a city park is a public tree. Bangor's ordinance requires written permission from the Public Works Director before anyone prunes or removes those trees.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/hazardous-ash-tree-removal-bangor"
      breadcrumb="Hazardous Ash Tree Removal"
      eyebrow="Ash tree removal · Bangor, ME"
      title="Hazardous Ash Tree Removal in Bangor, Maine"
      lead="Ash weakened by emerald ash borer becomes brittle and unpredictable. With detections in Hermon in 2023 and in Bangor in 2026, we connect you with independent local tree pros who assess declining ash near homes, driveways, and roads and remove hazardous trees safely."
      photo={photos.autumnBirches}
      serviceName="Hazardous Ash Tree Removal in Bangor, ME"
      serviceDescription="Assessment and removal of hazardous, declining, and dead ash trees, including emerald ash borer damage, in Bangor, Maine and surrounding Penobscot County towns."
      faqs={faqs}
      faqHeading="Ash tree removal questions"
      quoteHeading="Get a free ash tree estimate"
      quoteIntro="Tell us how many ash trees you have, what you are seeing in the canopy and bark, and what is under each tree."
      related={[
        { href: "/maine-tree-guides", label: "Central and Eastern Maine tree guides" },
        { href: "/eastern-white-pine-removal-bangor", label: "Eastern white pine removal and trimming" },
        { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
        { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
        { href: "/stump-grinding-bangor", label: "Stump grinding" },
        { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
        { href: "/tree-service-hermon-me", label: "Tree service in Hermon, ME" },
        { href: "/tree-service-orono-me", label: "Tree service in Orono, ME" },
      ]}
    >
      <h2>Emerald ash borer around Bangor</h2>
      <p>
        Emerald ash borer reached Maine in 2018. The timeline around Bangor since then:
      </p>
      <ul>
        <li>
          <strong>2023: Hermon.</strong> Emerald ash borer was identified in{" "}
          <Link href="/tree-service-hermon-me">Hermon</Link>, on Bangor&apos;s western
          border, the first detection in the immediate Bangor area.
        </li>
        <li>
          <strong>May 7, 2026: Bangor&apos;s first detection.</strong> The Maine Forest
          Service informed the city that emerald ash borer had been found on the east side
          of Bangor near Griffin Road. The city announced plans to remove high-risk ash
          from public land and to inject insecticide into hundreds of other public ash
          trees.
        </li>
        <li>
          <strong>July 2026: Capehart.</strong> An infestation was reported in
          Bangor&apos;s Capehart neighborhood, where the city removed dead, infested trees
          and treated others.
        </li>
      </ul>
      <p>
        On private property, the useful questions are canopy dieback, bark splits,
        woodpecker flecking, and whether the tree can hit a house or road if it fails.
        Nearby <Link href="/tree-service-orono-me">Orono</Link>&apos;s Tree Board has also
        asked residents to monitor ash trees and avoid moving firewood that could spread
        pests.
      </p>

      <h2>Is it an ash tree? Green, white, and black ash</h2>
      <p>
        Three ash species grow in Maine: green ash, white ash, and black ash, also called
        brown ash. Emerald ash borer attacks all three. Mountain ash is not a true ash and
        is not a host. Cues that a tree is an ash:
      </p>
      <ul>
        <li>
          <strong>Opposite branching:</strong> branches and buds sit directly across from
          each other.
        </li>
        <li>
          <strong>Compound leaves:</strong> several leaflets along one stalk with a leaflet
          at the tip. White ash usually has 5 to 7 leaflets; green and black ash usually
          have 7 to 9.
        </li>
        <li>
          <strong>Seeds:</strong> single-winged, paddle-shaped seeds that hang in clusters.
        </li>
        <li>
          <strong>Bark:</strong> mature ash bark is often ridged in a diamond pattern.
          Young black ash bark can look corky.
        </li>
      </ul>
      <p>
        Green ash makes up a large share of Bangor&apos;s urban ash, on both public and
        private property. Black ash has deep cultural importance to the Wabanaki people,
        who use it for traditional basketmaking.
      </p>

      <h2>Warning signs on an ash tree</h2>
      <ul>
        <li>Thinning leaves or dead branches in the top of the crown.</li>
        <li>Shoots sprouting from the trunk or around the base.</li>
        <li>Vertical splits in the bark.</li>
        <li>D-shaped exit holes or S-shaped galleries under loose bark.</li>
        <li>Heavy woodpecker activity that strips patches of outer bark, leaving lighter blond patches.</li>
        <li>Limbs that break off in wind that healthy trees nearby handle.</li>
      </ul>

      <h2>Quarantine and moving ash wood</h2>
      <p>
        Maine&apos;s emerald ash borer quarantine restricts moving ash wood, rooted ash,
        and hardwood firewood out of quarantined areas, which include parts of Penobscot
        County. The state proposed ending the quarantine in 2026 but decided in October
        2026 to keep it in effect. Bangor officials have also cautioned residents against
        removing ash wood from where it is cut, suggesting it be burned or chipped
        instead. The Maine Forest Service advises buying local firewood and says that for
        untreated firewood, 10 miles or less is best. In practice, keep ash logs and
        firewood on site or use them nearby rather than hauling them to a camp or another
        town. Check the Maine Forest Service for current quarantine maps and rules.
      </p>

      <h2>Remove, monitor, or treat?</h2>
      <p>
        Not every ash needs removal. A local tree pro can look at the tree and tell you
        whether removal, monitoring, or a conversation with a licensed pesticide
        applicator about treatment makes sense. Treatment is most effective on ash that
        are still healthy or only lightly affected; once a tree has lost much of its
        canopy, treatment may no longer be worthwhile. A declining ash close to a house,
        driveway, sidewalk, or road is the one that usually cannot wait, because brittle
        ash can fail suddenly.
      </p>

      <h2>Public vs. private ash trees</h2>
      <p>
        If the ash is rooted on your property, decisions about it are yours, and local
        tree pros can assess and remove it. If the trunk is in the street right-of-way or
        a park, it is a public tree managed by the city or town. In Bangor, written
        permission from the Public Works Director is required before anyone prunes or
        removes public trees. An estimate visit is a good time to sort out which side of
        the line a tree is on.
      </p>

      <h2>What affects the cost of ash removal</h2>
      <ul>
        <li>Height and trunk diameter.</li>
        <li>How brittle or dead the tree is, which affects climbing and rigging.</li>
        <li>Lean and the direction the tree could fall.</li>
        <li>Nearby houses, fences, driveways, and power lines.</li>
        <li>Access for trucks, chippers, and lifts.</li>
        <li>Whether logs are left on site and whether stump grinding is included.</li>
      </ul>

      <h2>Removing a hazardous ash safely</h2>
      <p>
        Dead and dying ash are often taken down in sections, with pieces lowered on
        ropes, because the wood may not hold a climber or rigging the way sound wood
        does. The estimate covers the removal method, access, cleanup, and whether{" "}
        <Link href="/stump-grinding-bangor">stump grinding</Link> is included. For other
        species and situations, see <Link href="/tree-removal-bangor">tree removal in Bangor</Link>{" "}
        and the <Link href="/maine-tree-guides">Central and Eastern Maine tree guides</Link>.
      </p>
    </LocalPage>
  );
}
