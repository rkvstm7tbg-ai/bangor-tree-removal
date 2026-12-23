import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tree Service Hermon ME",
  description:
    "Tree removal, trimming, stump grinding, ash tree removal, and lot clearing in Hermon, Maine. Free estimates for rural and suburban parcels west of Bangor.",
  path: "/tree-service-hermon-me",
});

const faqs = [
  {
    question: "Should I remove an ash tree in Hermon?",
    answer: "Not every ash needs removal. Emerald ash borer was detected in Hermon, so ash with thinning crowns, bark splits, or heavy woodpecker activity deserves a closer look. A local tree pro can assess the tree and explain whether removal, monitoring, or treatment by a licensed pesticide applicator makes sense.",
  },
  {
    question: "Do long driveways affect the job?",
    answer: "They can. Long driveways and soft shoulders change where the truck and chipper are staged. Open drop zones on larger parcels often make removals simpler than on city lots.",
  },
  {
    question: "Do you clear lots in Hermon?",
    answer: "Yes. Lot clearing for house sites, driveways, views, and overgrown field edges is common on Hermon parcels. The local pro marks what stays before cutting.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/tree-service-hermon-me"
      breadcrumb="Tree Service Hermon ME"
      eyebrow="Hermon · Penobscot County, ME"
      title="Tree Service in Hermon, Maine"
      lead="Hermon's rural and suburban parcels west of Bangor often have long driveways, open drop zones, and ash trees worth a closer look since emerald ash borer was detected in town."
      photo={photos.whitePineCoast}
      serviceName="Tree Service in Hermon, ME"
      serviceDescription="Tree removal, trimming, stump grinding, hazardous ash removal, storm-damage tree work, and lot clearing for parcels in Hermon, Maine."
      areaServed={["Hermon, ME","Bangor, ME","Levant, ME","Carmel, ME"]}
      faqs={faqs}
      faqHeading="Hermon tree service questions"
      quoteHeading="Get a free estimate in Hermon"
      quoteIntro="Tell us the road, what the trees are doing, and whether the job is one tree, ash in decline, or clearing."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
    { href: "/hazardous-ash-tree-removal-bangor", label: "Hazardous ash tree removal" },
    { href: "/lot-clearing-bangor", label: "Lot clearing" },
      ]}
    >
        <h2>Rural and suburban parcels west of Bangor</h2>
        <p>
          Hermon borders Bangor on the west, with village neighborhoods near the center and
          larger parcels, fields, and woodlots along roads heading toward Levant and
          Carmel. Many properties have long driveways and plenty of open space, which often
          allows a tree to be felled in a controlled direction rather than rigged down in
          pieces. Where a tree stands close to a house, barn, or line, sectional removal is
          still the safer plan.
        </p>
        <h2>Ash trees and emerald ash borer in Hermon</h2>
        <p>
          Emerald ash borer was detected in Hermon, next to Bangor. Ash with thinning
          crowns become brittle as they decline, and a dead ash can fail suddenly, which
          matters when it stands near a house, driveway, or road. If you have ash on your
          property, a look at the canopy, bark, and surroundings will show whether it is
          still sound. See our page on{" "}
          <Link href="/hazardous-ash-tree-removal-bangor">hazardous ash tree removal</Link>{" "}
          for the warning signs.
        </p>
        <h2>Services for Hermon properties</h2>
        <ul>
          <li><Link href="/tree-removal-bangor">Tree removal</Link> for hazardous, dead, and leaning trees.</li>
          <li><Link href="/hazardous-ash-tree-removal-bangor">Hazardous ash tree removal</Link> for declining ash.</li>
          <li><Link href="/lot-clearing-bangor">Lot clearing</Link> for building sites, driveways, and field edges.</li>
          <li><Link href="/tree-trimming-bangor">Tree trimming</Link> and <Link href="/stump-grinding-bangor">stump grinding</Link>.</li>
          <li><Link href="/emergency-tree-service-bangor">Storm-damage tree requests</Link> after storms.</li>
        </ul>
        <h2>Estimates in Hermon</h2>
        <p>
          Estimates are free. A local tree pro walks the property, looks at access and
          drop zones, and gives you a clear scope and cleanup plan.
        </p>
    </LocalPage>
  );
}
