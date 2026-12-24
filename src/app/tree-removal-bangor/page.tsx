import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { PagePhoto } from "@/components/MainePhoto";
import { TrustBar } from "@/components/TrustBar";
import { photos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({  title: "Tree Removal Bangor ME",
  description:
    "Tree removal in Bangor, ME for hazardous, dead, leaning, and ash trees. Free estimates, careful rigging on tight lots, and cleanup across Penobscot County.",
  path: "/tree-removal-bangor",
});

const faqs = [
  {
    question: "Can a large pine be removed without tearing up a Bangor backyard?",
    answer:
      "Often yes, if the crew can climb or use a lift and lower sections on ropes. The limiting factors are fence gates, septic fields, wet lawns, and whether the tree can fall into an open drop zone. The estimate notes which method fits your lot.",
  },
  {
    question: "What does tree removal usually cost in the Bangor area?",
    answer:
      "Price follows height, diameter, lean, nearby structures, and how far brush has to be carried. A small roadside stem is a different job from a 70-foot pine over a garage. Local pros quote after seeing the tree, not from a generic online range.",
  },
  {
    question: "Is the stump removed too?",
    answer:
      "Removal takes the tree down and hauls or chips the wood and brush, depending on the estimate. The stump stays unless stump grinding is added. Many homeowners grind later in the same season once the yard dries out.",
  },
  {
    question: "Is it legal for an unlicensed crew to fell a tree in a developed Bangor neighborhood?",
    answer:
      "Maine requires an arborist license for felling trees in developed areas and for other listed arboriculture work. Ask to see the license, and ask for proof of liability insurance before work starts.",
  },
];

export default function TreeRemovalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Tree Removal in Bangor, ME",
          description:
            "Hazardous and routine tree removal for homes and lots in Bangor, Maine and nearby Penobscot County towns.",
          path: "/tree-removal-bangor",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tree Removal Bangor", path: "/tree-removal-bangor" },
        ])}
      />
      <PageIntro
        eyebrow="Tree removal · Bangor, ME"
        title="Tree Removal in Bangor, ME for Hazardous and Unwanted Trees"
        lead="Dead ash, split maple, and pine leaning over a roof do not get safer by waiting. We connect you with independent local tree pros who remove trees on city lots and larger parcels, then clear the wood and brush so the yard is usable again."
        image={photos.acadiaLakeshore}
      />
      <TrustBar />
      <PagePhoto photo={photos.acadiaLakeshore} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">
        <h2>When removal is the right call</h2>
        <p>
          Pruning can save a tree with a few damaged limbs. Removal is the better plan
          when the trunk is cracked, the roots have lifted, more than half the crown is
          dead, or the tree has already started toward a house, garage, or road. In
          Bangor, removals are also driven by emerald ash borer. Ash was found infested
          in Hermon, and private ash with heavy dieback can fail in wind once the wood
          dries and brittles.
        </p>
        <p>
          Other common removal trees around Penobscot County are aging white pine with
          included bark, storm-topped red maple, and birch that never recovered from ice.
          A tree can look full of leaves in July and still be structurally done. A good pro judges
          the stem, roots, and target, not just the foliage.
        </p>
        <h2>Tight lots, river wind, and drop zones</h2>
        <p>
          Older Bangor neighborhoods leave little room between houses. Brewer lots across
          the river have the same problem, plus exposure to wind off the Penobscot.
          Where a tree cannot be felled in one piece, it is climbed or reached with a
          lift and taken down in sections. Brush is chipped when the chipper can get
          close; otherwise it is carried out. A good pro talks about lawn protection, parked cars,
          and overhead service drops before the first cut.
        </p>
        <h2>Private trees and city trees are different jobs</h2>
        <p>
          If the trunk rises from your yard, you arrange the work. Bangor holds private
          owners responsible for keeping those trees from becoming a public hazard. If
          the trunk is in the street right-of-way or a park, it is a public tree. City
          residents are not supposed to hire a crew to cut those trees. Report them to
          Bangor Forestry instead. An estimate visit is a good time to sort out which
          side of the sidewalk the tree is on.
        </p>
        <h2>What happens on removal day</h2>
        <ul>
          <li>The crew confirms the tree, the drop zone, and any utilities you flagged.</li>
          <li>The area under the work is kept clear.</li>
          <li>The tree is felled or sectionalized, then limbed and cut to movable lengths.</li>
          <li>Wood and brush are chipped, stacked, or hauled according to the estimate.</li>
          <li>The stump is left at the agreed height unless grinding is scheduled.</li>
        </ul>
        <p>
          If you are comparing bids, ask each company the same questions: who is the
          licensed arborist on site, what insurance certificate they carry, whether
          cleanup is included, and whether the price changes if the tree is hollow or
          hung up. Then look at{" "}
          <Link href="/stump-grinding-bangor">stump grinding</Link> and{" "}
          <Link href="/tree-trimming-bangor">trimming</Link> if only part of the tree is
          the problem.
        </p>
        <p>
          For species-specific advice, see the{" "}
          <Link href="/maine-tree-guides">Central and Eastern Maine tree guides</Link>,
          including{" "}
          <Link href="/hazardous-ash-tree-removal-bangor">hazardous ash tree removal</Link>{" "}
          and{" "}
          <Link href="/eastern-white-pine-removal-bangor">eastern white pine removal and trimming</Link>.
          Nearby town pages cover{" "}
          <Link href="/tree-service-brewer-me">Brewer</Link>,{" "}
          <Link href="/tree-service-glenburn-me">Glenburn</Link>,{" "}
          <Link href="/tree-service-veazie-me">Veazie</Link>, and other{" "}
          <Link href="/service-areas">Penobscot County service areas</Link>.
        </p>
      </article>
      <Faq items={faqs} heading="Tree removal questions" />
      <QuoteSection
        source="/tree-removal-bangor"
        heading="Get a free tree removal estimate"
        intro="Include the town, roughly how tall the tree is, and what it could hit. That is enough to get a local pro scheduled for a look."
      />
    </>
  );
}
