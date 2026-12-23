import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Hazardous Ash Tree Removal Bangor ME",
  description:
    "Hazardous ash tree removal in Bangor, Maine. Warning signs of emerald ash borer decline, when removal makes sense, and safe removal of brittle dead ash. Free estimates.",
  path: "/hazardous-ash-tree-removal-bangor",
});

const faqs = [
  {
    question: "How do I know if my ash tree has emerald ash borer?",
    answer: "Common signs include thinning in the upper canopy, shoots sprouting from the trunk or base, vertical bark splits, S-shaped tunnels under loose bark, D-shaped exit holes, and heavy woodpecker flecking. A closer look is the best way to judge how far decline has gone.",
  },
  {
    question: "Does every ash tree need to be removed?",
    answer: "No. A healthy ash away from targets may be monitored or treated by a licensed pesticide applicator. Removal makes more sense when the tree is declining and could hit a house, road, driveway, or frequently used part of the yard.",
  },
  {
    question: "Why are dead ash trees dangerous to remove?",
    answer: "Ash wood becomes brittle as the tree dies, so limbs and trunk sections can snap without warning. Dead ash often needs to be taken down in controlled sections rather than climbed the usual way.",
  },
  {
    question: "Can city ash trees be removed by a homeowner's contractor?",
    answer: "Ash in the street right-of-way or a city park is a public tree. Bangor's ordinance requires written permission from the Public Works Director before anyone prunes or removes those trees.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/hazardous-ash-tree-removal-bangor"
      breadcrumb="Hazardous Ash Tree Removal"
      eyebrow="Ash tree removal · Bangor, ME"
      title="Hazardous Ash Tree Removal in Bangor, Maine"
      lead="Ash weakened by emerald ash borer becomes brittle and unpredictable. We connect you with local tree pros who assess declining ash near homes, driveways, and roads and remove hazardous trees safely."
      photo={photos.autumnBirches}
      serviceName="Hazardous Ash Tree Removal in Bangor, ME"
      serviceDescription="Assessment and removal of hazardous, declining, and dead ash trees, including emerald ash borer damage, in Bangor, Maine and surrounding Penobscot County towns."
      faqs={faqs}
      faqHeading="Ash tree removal questions"
      quoteHeading="Get a free ash tree estimate"
      quoteIntro="Tell us how many ash trees you have, what you are seeing in the canopy and bark, and what is under each tree."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
    { href: "/tree-service-hermon-me", label: "Tree service in Hermon, ME" },
      ]}
    >
        <h2>Emerald ash borer around Bangor</h2>
        <p>
          Emerald ash borer was found in Hermon, next to Bangor, and the city has been
          treating some public ash and removing hazardous ones. On private property, the
          useful questions are canopy dieback, bark splits, woodpecker flecking, and
          whether the tree can hit a house or road if it fails.
        </p>
        <h2>Warning signs on an ash tree</h2>
        <ul>
          <li>Thinning leaves or dead branches in the top of the crown.</li>
          <li>Shoots sprouting from the trunk or around the base.</li>
          <li>Vertical splits in the bark.</li>
          <li>D-shaped exit holes or S-shaped galleries under loose bark.</li>
          <li>Heavy woodpecker activity that strips patches of outer bark.</li>
          <li>Limbs that break off in wind that healthy trees nearby handle.</li>
        </ul>
        <h2>Remove, monitor, or treat?</h2>
        <p>
          Not every ash needs removal. A local tree pro can look at the tree and tell you whether
          removal, monitoring, or a conversation with a licensed pesticide applicator about
          treatment makes sense. A declining ash close to a house, driveway, sidewalk, or
          road is the one that usually cannot wait, because brittle ash can fail suddenly.
        </p>
        <h2>Removing a hazardous ash safely</h2>
        <p>
          Dead and dying ash are often taken down in sections, with pieces lowered on
          ropes, because the wood may not hold a climber or rigging the way sound wood
          does. The estimate covers the removal method, access, cleanup, and whether{" "}
          <Link href="/stump-grinding-bangor">stump grinding</Link> is included. For other
          species and situations, see <Link href="/tree-removal-bangor">tree removal in Bangor</Link>.
        </p>
    </LocalPage>
  );
}
