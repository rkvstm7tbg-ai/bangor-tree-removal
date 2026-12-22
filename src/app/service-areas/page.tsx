import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { TrustBar } from "@/components/TrustBar";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Tree Service Areas Near Bangor ME",
  description:
    "Tree removal and trimming in Bangor, Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, and surrounding Penobscot County. Free estimates.",
  alternates: { canonical: "/service-areas" },
};

const faqs = [
  {
    question: "Do you serve towns outside the list on this page?",
    answer:
      "The regular area is Bangor and the nearby Penobscot County towns named here. If you are in a surrounding town such as Holden, Eddington, Orrington, or Levant, send the address. We will confirm whether the job is in range before scheduling.",
  },
  {
    question: "Is travel included in the estimate?",
    answer:
      "Estimates for towns in the core service area are free. The job price reflects the work, access, and cleanup. If a site is far out a rural road, we will say so when we confirm the visit.",
  },
  {
    question: "Can you work on camps and seasonal roads?",
    answer:
      "Yes, when a truck and chipper can reach the site or the wood can be left in agreed lengths. Mud season and unplowed camp roads can delay equipment. Note the road condition on the form.",
  },
];

const towns = [
  {
    name: "Bangor",
    text: "City lots, street-adjacent yards, and wooded parcels north of downtown. We separate private trees from public street trees, which Bangor Public Works controls. Common calls include pine over garages, ash in decline, and storm limbs on older housing stock.",
  },
  {
    name: "Brewer",
    text: "Across the Penobscot from Bangor, with river wind and many compact residential lots. Removals often need sectional work rather than a straight fell. Ice and wind off the river show up first on exposed crowns.",
  },
  {
    name: "Hampden",
    text: "Larger yards and mixed woods along the Route 1A side of the metro. Homeowners here often want a hazardous tree out and the stump ground so the lawn reads as one piece again. Lot-edge clearing is common where fields meet woods.",
  },
  {
    name: "Orono",
    text: "Homes and rentals near the University of Maine, plus wooded streets toward the Stillwater. Landlords call for cracked limbs over parking and tenants’ entries. Access can be tight on student-rental streets during the school year.",
  },
  {
    name: "Old Town",
    text: "River and island geography, older trees near water, and neighborhoods where a failed stem can reach a road quickly. Saturated soils after spring melt matter when we judge lean and root plate movement.",
  },
  {
    name: "Veazie",
    text: "A small town between Bangor and Orono with residential lots and mature yard trees. Most jobs are single-tree removals, roof clearance pruning, and stumps left from earlier cuts.",
  },
  {
    name: "Hermon",
    text: "Rural and suburban parcels west of Bangor. Emerald ash borer was detected in Hermon, so ash with thinning crowns deserves a closer look. Longer driveways and open drop zones change how equipment is staged.",
  },
  {
    name: "Glenburn",
    text: "Wooded lots north of Bangor where wind hits taller pine and spruce. Storm trees often land across driveways. Clearing is as much about access and brush as it is about the one stem that fell.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
        ])}
      />
      <PageIntro
        eyebrow="Penobscot County"
        title="Tree Service Areas Around Bangor, Maine"
        lead="Crews work Bangor and the towns that share its weather, roads, and tree cover: Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, and surrounding Penobscot County."
      />
      <TrustBar />
      <section className="mx-auto max-w-6xl px-4 py-10">
        <p className="max-w-3xl leading-7 text-muted">
          Local tree work is mostly about access and targets. A removal in Capehart is
          a different setup from a storm pine across a Glenburn driveway. The notes
          below are how those towns usually show up on an estimate.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {towns.map((town) => (
            <article key={town.name} className="rounded-xl border border-line bg-white p-5">
              <h2 className="font-display text-2xl text-pine">{town.name}</h2>
              <p className="mt-2 leading-7 text-muted">{town.text}</p>
            </article>
          ))}
        </div>
      </section>
      <article className="prose-site mx-auto max-w-3xl px-4 pb-6">
        <h2>Surrounding Penobscot County</h2>
        <p>
          We also take jobs in surrounding Penobscot County communities when the site
          is reachable and the work matches the crew. That includes tree removal,
          trimming, stump grinding, emergency storm calls, and lot clearing. Use the
          form and name the town. If you already know you need a specific service,
          start with{" "}
          <Link href="/tree-removal-bangor">tree removal</Link>,{" "}
          <Link href="/emergency-tree-service-bangor">emergency service</Link>, or{" "}
          <Link href="/contact">contact</Link>.
        </p>
      </article>
      <Faq items={faqs} heading="Service area questions" />
      <QuoteSection
        source="/service-areas"
        heading="Get a free estimate in your town"
        intro="Choose your city on the form. If you are nearby but not listed, pick the Penobscot County option and name the town in the job details."
      />
    </>
  );
}
