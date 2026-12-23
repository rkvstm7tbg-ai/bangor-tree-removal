import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Hampden ME",
  description:
    "Tree removal, trimming, stump grinding, and lot-edge clearing in Hampden, Maine. Free estimates for larger yards and mixed woods along Route 1A south of Bangor.",
  path: "/tree-service-hampden-me",
});

const faqs = [
  {
    question: "Can you clear the edge of a field or woodlot in Hampden?",
    answer: "Yes. Lot-edge clearing can be selective, keeping healthy trees and removing brush, storm debris, and poor-quality stems. The local pro walks the line with you and marks what stays before cutting starts.",
  },
  {
    question: "Do you leave firewood from a removal?",
    answer: "If you heat with wood, tell us when you request the estimate. Logs can often be cut and left in a reachable spot, while brush is chipped or hauled depending on the scope.",
  },
  {
    question: "Is stump grinding available in Hampden?",
    answer: "Yes. Many Hampden homeowners want the stump ground after a removal so the lawn reads as one piece again. Grinding can be included on the same estimate.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-hampden-me"
      breadcrumb="Tree Service Hampden ME"
      eyebrow="Hampden · Penobscot County, ME"
      title="Tree Service in Hampden, Maine"
      lead="Hampden's larger yards and mixed woods south of Bangor bring a mix of single hazardous trees, stump grinding, and lot-edge clearing where fields meet woods. We connect Hampden homeowners with local tree pros for all three."
      photo={photos.graftonBirches}
      serviceName="Tree Service in Hampden, ME"
      serviceDescription="Tree removal, trimming, stump grinding, storm-damage tree work, and lot clearing for yards and parcels in Hampden, Maine."
      areaServed={["Hampden, ME","Bangor, ME","Winterport, ME","Newburgh, ME"]}
      faqs={faqs}
      faqHeading="Hampden tree service questions"
      quoteHeading="Get a free estimate in Hampden"
      quoteIntro="Tell us whether it is one tree, several stumps, or a stretch of overgrown edge, and how equipment can reach it."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
    { href: "/lot-clearing-bangor", label: "Lot clearing in Bangor and nearby towns" },
      ]}
    >
        <h2>Larger yards and mixed woods in Hampden</h2>
        <p>
          Hampden runs south from Bangor along the Penobscot, with the Route 1A corridor,
          village neighborhoods, and rural roads heading toward Newburgh and Winterport.
          Compared with Bangor&apos;s city lots, many Hampden properties have more yard,
          more trees, and longer driveways. That usually means better access for equipment,
          but also more trees to watch as they age.
        </p>
        <p>
          Common Hampden requests include taking out a hazardous pine or maple near the
          house, grinding the stump so the lawn is usable again, and cleaning up the edge
          where a field meets the woods. After storms, limbs and whole trees across long
          driveways are a frequent call.
        </p>
        <h2>Services for Hampden properties</h2>
        <ul>
          <li><Link href="/tree-removal-bangor">Tree removal</Link> for hazardous, dead, and storm-damaged trees.</li>
          <li><Link href="/tree-trimming-bangor">Tree trimming</Link> for clearance, crown cleaning, and view pruning.</li>
          <li><Link href="/stump-grinding-bangor">Stump grinding</Link> below grade for lawns, beds, and building pads.</li>
          <li><Link href="/lot-clearing-bangor">Lot clearing</Link> for house sites, driveways, and overgrown edges.</li>
          <li><Link href="/emergency-tree-service-bangor">Storm-damage tree requests</Link> after wind, ice, and snow.</li>
        </ul>
        <h2>Estimates in Hampden</h2>
        <p>
          Estimates are free. A local tree pro walks the property with you, looks at the
          trees and access, and explains the scope and cleanup before any work starts. If
          you are just outside Hampden in Winterport or Newburgh, send the address and we
          will confirm whether
          the job is in range.
        </p>
    </LocalPage>
  );
}
