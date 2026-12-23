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

export const metadata = pageMetadata({  title: "Tree Trimming Bangor ME",
  description:
    "Tree trimming and pruning in Bangor, Maine. Clear roofs, driveways, and storm-damaged limbs with licensed local pros. Free estimates in Brewer, Hampden, and Orono.",
  path: "/tree-trimming-bangor",
});

const faqs = [
  {
    question: "When is the best time to trim trees in Bangor?",
    answer:
      "Deadwood and clearance pruning can be done in most seasons when the tree is safe to climb and the ground can take equipment. Late winter is a practical window for many hardwoods because the structure is easy to see. Oak pruning is often timed to reduce disease risk; a local pro can say if timing matters for your tree.",
  },
  {
    question: "Can branches hanging over the roof be trimmed?",
    answer:
      "Yes. Roof clearance reduces abrasion, clogged valleys, and the chance a limb punches through in a wind or ice event. Local pros prune back to a proper lateral where the tree allows it, rather than shearing the crown into a flat top.",
  },
  {
    question: "Can trees near power lines be trimmed?",
    answer:
      "Service drops and primary lines are a utility matter when the work requires getting close to energized conductors. Stay back, and call the utility if a limb is on a line. A qualified local pro can prune clearance on the house side of a tree when it is safe and legal to do so.",
  },
  {
    question: "Is topping a good way to shorten a tall pine?",
    answer:
      "Topping leaves stubs that sprout weakly and decay. A tall pine that has become a hazard near a house is usually a removal or a carefully planned reduction, not a topped stem. A local pro can tell you if the tree can be pruned safely or if it should come down.",
  },
];

export default function TreeTrimmingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Tree Trimming and Pruning in Bangor, ME",
          description:
            "Crown cleaning, clearance pruning, and corrective trimming for trees in Bangor, Maine and nearby towns.",
          path: "/tree-trimming-bangor",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Tree Trimming Bangor", path: "/tree-trimming-bangor" },
        ])}
      />
      <PageIntro
        eyebrow="Tree trimming · Bangor, ME"
        title="Tree Trimming and Pruning in Bangor, Maine"
        lead="Good pruning keeps limbs off the roof, opens a driveway, and removes cracked wood before the next ice storm. Local tree pros prune for structure and clearance, then clean up the brush."
        image={photos.graftonBirches}
      />
      <TrustBar />
      <PagePhoto photo={photos.graftonBirches} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">
        <h2>Pruning that holds up to Maine weather</h2>
        <p>
          Bangor trees take wet snow, ice, and wind in the same winter. Limbs that
          already rub the roof, hang over a sidewalk, or grow with weak attachments are
          the ones that fail first. Trimming is how you take that weight and leverage
          down without removing a healthy tree you still want for shade.
        </p>
        <p>
          Pros climb or use a lift when the work requires leaving the ground. Maine treats
          that climbing prune work as licensed arborist work, which is one reason a cheap
          cash crew is a poor bargain. The person in the tree should be able to show a
          Maine arborist license.
        </p>
        <h2>Jobs homeowners ask for most</h2>
        <ul>
          <li>Crown cleaning: dead, dying, and broken limbs removed after storms or drought stress.</li>
          <li>Clearance: roof, chimney, driveway, walk, and neighbor-fence clearance.</li>
          <li>Raising: lower limbs lifted so a mower, truck, or plow can pass.</li>
          <li>Corrective pruning: storm stubs and old poor cuts cleaned up where the tree can still respond.</li>
          <li>View and light pruning: selective thinning on wooded lots in Hampden, Glenburn, and north Bangor.</li>
        </ul>
        <h2>What a good tree pro will not do to a tree</h2>
        <p>
          A good tree pro does not top trees to make them shorter, and does not strip
          the interior bare and leave a thin shell of leaves on the outside. Both practices create weakly
          attached sprouts and more storm breakage later. If a tree is too close to the
          house to prune into a safe shape,{" "}
          <Link href="/tree-removal-bangor">removal</Link> is the honest recommendation.
        </p>
        <h2>After ice and wind</h2>
        <p>
          A limb that is cracked but still hanging is a pruning emergency, not a
          weekend project. Keep people out from under it. If the limb is on a line or
          has opened a hole in the roof, start with{" "}
          <Link href="/emergency-tree-service-bangor">storm-damage tree help</Link>.
          Once the immediate hazard is down, the rest of the crown can be cleaned so
          the tree is not left with torn stubs.
        </p>
        <h2>Cleanup</h2>
        <p>
          Trimming creates a surprising amount of brush, especially on maple and oak.
          The estimate says whether chips stay for beds, get hauled, or wood is cut for
          the owner. Tell us if you heat with wood and want logs left at a reachable
          spot on the driveway.
        </p>
      </article>
      <Faq items={faqs} heading="Tree trimming questions" />
      <QuoteSection
        source="/tree-trimming-bangor"
        heading="Get a free trimming estimate"
        intro="Mention which trees need work and whether limbs are on the roof, a line, or the neighbor’s side."
      />
    </>
  );
}
