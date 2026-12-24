import Link from "next/link";
import { LocalPage } from "@/components/LocalPage";
import { photos } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Central & Eastern Maine Tree Guides | Bangor Area Tree Care",
  description:
    "Tree guides for homeowners in Bangor and Penobscot County, Maine: emerald ash borer and hazardous ash, eastern white pine, and removal basics. More species guides coming.",
  path: "/maine-tree-guides",
  absoluteTitle: true,
});

const faqs = [
  {
    question: "Which trees around Bangor most often need removal?",
    answer:
      "Common removal calls involve ash weakened by emerald ash borer, tall eastern white pines with lean, dead tops, or storm damage, aging maples with cavities or weak unions, and storm-broken trees of many species. The species matters, but the tree's condition and what it could hit matter most.",
  },
  {
    question: "Can I treat an ash tree myself for emerald ash borer?",
    answer:
      "Pesticide treatments for emerald ash borer should be handled by a licensed Maine pesticide applicator. A local tree pro can assess the tree's condition and help you decide whether treatment or removal makes more sense.",
  },
  {
    question: "Who decides whether a street tree is removed?",
    answer:
      "Street and public trees are generally managed by the city or town. In Bangor, public trees are handled through the city's forestry program. Contact your municipality before pruning or removing a tree in the right-of-way.",
  },
  {
    question: "Are more tree guides coming?",
    answer:
      "Yes. Planned topics include maple, red oak and browntail moth, birch, and spruce and fir in Central and Eastern Maine. Until those guides are published, the tree removal page covers general removal questions.",
  },
];

const guides = [
  {
    href: "/hazardous-ash-tree-removal-bangor",
    title: "Hazardous ash trees and emerald ash borer",
    text: "How to recognize green, white, and black ash, spot emerald ash borer decline, understand the Bangor-area detections in Hermon (2023) and Bangor (2026), and decide between monitoring, treatment by a licensed applicator, and removal.",
  },
  {
    href: "/eastern-white-pine-removal-bangor",
    title: "Eastern white pine removal and trimming",
    text: "Why tall white pines blow over or drop limbs in nor'easters, snow, and ice, the warning signs to watch for, and how removals near homes and power lines are planned.",
  },
  {
    href: "/tree-removal-bangor",
    title: "Tree removal in Bangor",
    text: "General guidance on when removal is the right call, tight lots and drop zones, private versus city trees, and what happens on removal day.",
  },
];

const towns = [
  { href: "/tree-service-brewer-me", name: "Brewer" },
  { href: "/tree-service-orono-me", name: "Orono" },
  { href: "/tree-service-hampden-me", name: "Hampden" },
  { href: "/tree-service-old-town-me", name: "Old Town" },
  { href: "/tree-service-hermon-me", name: "Hermon" },
  { href: "/tree-service-glenburn-me", name: "Glenburn" },
  { href: "/tree-service-orrington-me", name: "Orrington" },
  { href: "/tree-service-holden-me", name: "Holden" },
  { href: "/tree-service-veazie-me", name: "Veazie" },
];

export default function Page() {
  return (
    <LocalPage
      path="/maine-tree-guides"
      breadcrumb="Maine Tree Guides"
      eyebrow="Tree guides · Central & Eastern Maine"
      title="Central and Eastern Maine Tree Guides"
      lead="Practical guides to the trees homeowners around Bangor and Penobscot County deal with most, from ash threatened by emerald ash borer to tall eastern white pines. Bangor Tree Removal connects homeowners with independent local tree pros for assessment, removal, and trimming."
      photo={photos.autumnBirches}
      serviceName="Central and Eastern Maine Tree Guides"
      serviceDescription="Educational tree guides for homeowners in Bangor, Maine and surrounding Penobscot County towns."
      faqs={faqs}
      faqHeading="Tree guide questions"
      quoteHeading="Get a free estimate for your tree"
      quoteIntro="Tell us the species if you know it, what the tree is doing, and what sits under it."
      related={[
        { href: "/hazardous-ash-tree-removal-bangor", label: "Hazardous ash tree removal" },
        { href: "/eastern-white-pine-removal-bangor", label: "Eastern white pine removal and trimming" },
        { href: "/tree-removal-bangor", label: "Tree removal in Bangor" },
        { href: "/tree-trimming-bangor", label: "Tree trimming and pruning" },
      ]}
    >
      <h2>Guides available now</h2>
      <ul>
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href}>{g.title}</Link>: {g.text}
          </li>
        ))}
      </ul>

      <h2>Why species matters around Bangor</h2>
      <p>
        Central and Eastern Maine&apos;s mix of northern hardwoods and evergreens means
        homeowners see different problems depending on what grows in the yard. Ash can go
        from healthy-looking to brittle within a few years once emerald ash borer takes
        hold. Eastern white pine grows tall and can drop heavy limbs under snow and ice.
        Maples planted as shade trees decades ago develop cavities and weak unions as they
        age. Knowing the species helps you understand the risk, but a close look at the
        trunk, roots, and crown is what decides whether a tree can be pruned or needs to
        come down.
      </p>

      <h2>Coming soon: more species guides</h2>
      <ul>
        <li>
          <strong>Maple:</strong> aging sugar and Norway maples, weak unions, cavities,
          and pruning for clearance.
        </li>
        <li>
          <strong>Red oak and browntail moth:</strong> oak health, storm damage, and
          dealing with browntail moth webs and irritating hairs safely.
        </li>
        <li>
          <strong>Birch:</strong> paper birch decline, bronze birch borer, and storm and
          ice damage.
        </li>
        <li>
          <strong>Spruce and fir:</strong> shallow roots, windthrow on wet sites, and
          blowdowns on wooded lots.
        </li>
      </ul>

      <h2>Tree guides by town</h2>
      <p>
        Local conditions vary from river-wind lots in Brewer to wooded parcels in
        Glenburn. Each Penobscot County town page covers neighborhoods, local tree
        problems, and who handles street trees and power lines:
      </p>
      <ul>
        <li>
          <Link href="/tree-removal-bangor">Bangor</Link>
        </li>
        {towns.map((t) => (
          <li key={t.href}>
            <Link href={t.href}>{t.name} tree service</Link>
          </li>
        ))}
      </ul>
    </LocalPage>
  );
}
