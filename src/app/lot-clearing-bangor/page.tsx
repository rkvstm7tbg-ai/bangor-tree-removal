import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Lot Clearing Bangor ME",
  description:
    "Lot clearing in Bangor, Maine for house sites, driveways, views, and overgrown field edges. Selective clearing that keeps healthy trees. Free estimates.",
  path: "/lot-clearing-bangor",
});

const faqs = [
  {
    question: "Can you clear a lot but keep the healthy trees?",
    answer: "Yes. Selective clearing keeps healthy, well-placed trees and removes brush, storm debris, and poor-quality stems. The local pro walks the line with you and marks what stays before cutting starts.",
  },
  {
    question: "What happens to stumps on a cleared lot?",
    answer: "Stumps can be ground or left high if the next step is excavation. Tell us what the land is for, such as a house site, driveway, lawn, or field, so the finish matches.",
  },
  {
    question: "Do you clear lots outside Bangor?",
    answer: "Yes. Lot clearing is common on parcels in Hermon, Glenburn, Hampden, and surrounding Penobscot County. Send the town and describe access for equipment.",
  },
];

export default function Page() {
  return (
    <LocalPage
      path="/lot-clearing-bangor"
      breadcrumb="Lot Clearing Bangor"
      eyebrow="Lot clearing · Bangor, ME"
      title="Lot Clearing in Bangor, Maine"
      lead="Selective clearing for house sites, driveways, views, and overgrown edges, or heavier clearing where brush, storm debris, and poor-quality stems have taken over a parcel."
      photo={photos.sunlitWoods}
      serviceName="Lot Clearing in Bangor, ME"
      serviceDescription="Selective and full lot clearing for building sites, driveways, views, and overgrown edges in Bangor, Maine and surrounding Penobscot County towns."
      faqs={faqs}
      faqHeading="Lot clearing questions"
      quoteHeading="Get a free lot clearing estimate"
      quoteIntro="Describe the area to clear, what you want to keep, and what the land will be used for next."
      related={[
    { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
    { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
    { href: "/stump-grinding-bangor", label: "Stump grinding" },
    { href: "/emergency-tree-service-bangor", label: "Storm-damage tree requests" },
    { href: "/hazardous-ash-tree-removal-bangor", label: "Hazardous ash tree removal" },
      ]}
    >
        <h2>Clearing that matches what the land is for</h2>
        <p>
          Lot clearing is selective when you want to keep healthy trees and open a house
          site, driveway, or field edge. It is heavier when brush, storm debris, and
          poor-quality stems have taken over a parcel in Hermon, Glenburn, or rural Bangor.
          A local pro walks the line you care about, marks what stays, and talks through
          access for equipment before any cutting starts.
        </p>
        <h2>Common lot clearing projects</h2>
        <ul>
          <li>Opening a house site or garage pad while keeping shade trees worth saving.</li>
          <li>Clearing a new driveway route or widening an overgrown one.</li>
          <li>Opening views and letting light into wooded yards north of Bangor.</li>
          <li>Reclaiming field edges where brush and saplings have crept in.</li>
          <li>Cleaning up storm debris and downed stems after wind and ice.</li>
        </ul>
        <h2>Access, boundaries, and permits</h2>
        <p>
          Equipment access shapes the plan and the price. Note gates, wet ground, slopes,
          and whether a truck and chipper can reach the area. If the boundary with a
          neighbor is unclear, confirm it before clearing so only trees on your property
          are cut. Shoreland areas near lakes, rivers, and streams can have clearing limits
          under Maine shoreland zoning, so check with the town office if your lot is near
          water.
        </p>
        <h2>After clearing</h2>
        <p>
          Brush can be chipped on site or hauled, and logs can be cut and left if you heat
          with wood. Stumps can be ground with{" "}
          <Link href="/stump-grinding-bangor">stump grinding</Link> or left high for
          excavation. If individual hazardous trees are the real concern rather than the
          whole lot, see <Link href="/tree-removal-bangor">tree removal in Bangor</Link>.
        </p>
    </LocalPage>
  );
}
