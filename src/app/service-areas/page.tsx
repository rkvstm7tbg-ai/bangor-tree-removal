import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { TrustBar } from "@/components/TrustBar";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { townPages } from "@/lib/towns";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({  title: "Tree Service Areas Near Bangor ME",
  description:
    "Tree removal and trimming in Bangor, Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, Orrington, Holden, and surrounding Penobscot County. Free estimates.",
  path: "/service-areas",
});

const faqs = [
  {
    question: "Do you serve towns outside the list on this page?",
    answer:
      "The regular area is Bangor and the nearby Penobscot County towns named here. If you are in a surrounding Penobscot County town such as Eddington, Milford, Levant, or Carmel, send the address. We will confirm whether a local pro can cover the job before scheduling.",
  },
  {
    question: "Is travel included in the estimate?",
    answer:
      "Estimates for towns in the core service area are free. The job price reflects the work, access, and cleanup. If a site is far out a rural road, the local pro should say so when the visit is confirmed.",
  },
  {
    question: "Can tree pros work on camps and seasonal roads?",
    answer:
      "Yes, when a truck and chipper can reach the site or the wood can be left in agreed lengths. Mud season and unplowed camp roads can delay equipment. Note the road condition on the form.",
  },
];

const towns = [
  {
    name: "Bangor",
    href: "/",
    text: "City lots, street-adjacent yards, and wooded parcels north of downtown. Local pros separate private trees from public street trees, which Bangor Public Works controls. Common calls include pine over garages, ash in decline, and storm limbs on older housing stock.",
  },
  {
    name: "Brewer",
    href: "/tree-service-brewer-me",
    text: "Across the Penobscot from Bangor, with river wind and many compact residential lots. Removals often need sectional work rather than a straight fell. Ice and wind off the river show up first on exposed crowns.",
  },
  {
    name: "Hampden",
    href: "/tree-service-hampden-me",
    text: "Larger yards and mixed woods along the Route 1A side of the metro. Homeowners here often want a hazardous tree out and the stump ground so the lawn reads as one piece again. Lot-edge clearing is common where fields meet woods.",
  },
  {
    name: "Orono",
    href: "/tree-service-orono-me",
    text: "Homes and rentals near the University of Maine, plus wooded streets toward the Stillwater. Landlords call for cracked limbs over parking and tenants’ entries. Access can be tight on student-rental streets during the school year.",
  },
  {
    name: "Old Town",
    href: "/tree-service-old-town-me",
    text: "River and island geography, older trees near water, and neighborhoods where a failed stem can reach a road quickly. Saturated soils after spring melt matter when judging lean and root plate movement.",
  },
  {
    name: "Veazie",
    href: "/tree-service-veazie-me",
    text: "A small town between Bangor and Orono with residential lots and mature yard trees. Most jobs are single-tree removals, roof clearance pruning, and stumps left from earlier cuts.",
  },
  {
    name: "Hermon",
    href: "/tree-service-hermon-me",
    text: "Rural and suburban parcels west of Bangor. Emerald ash borer was detected in Hermon, so ash with thinning crowns deserves a closer look. Longer driveways and open drop zones change how equipment is staged.",
  },
  {
    name: "Glenburn",
    href: "/tree-service-glenburn-me",
    text: "Wooded lots north of Bangor where wind hits taller pine and spruce. Storm trees often land across driveways. Clearing is as much about access and brush as it is about the one stem that fell.",
  },
  {
    name: "Orrington",
    href: "/tree-service-orrington-me",
    text: "South of Brewer along Route 15 and the Penobscot River, with river-wind exposure and rural parcels in South Orrington. Common requests include storm-damaged trees, stump grinding, and clearing field edges.",
  },
  {
    name: "Holden",
    href: "/tree-service-holden-me",
    text: "East of Brewer, with hilly wooded lots, the Route 1A corridor, and rural East Holden. Clearing for new builds and storm-damage cleanup are frequent requests.",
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
        lead="Local tree pros serve Bangor and the towns that share its weather, roads, and tree cover: Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, Orrington, Holden, and surrounding Penobscot County."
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
              <h2 className="font-display text-2xl text-pine">
                {"href" in town && town.href ? (
                  <Link href={town.href} className="hover:underline">
                    {town.name} tree service
                  </Link>
                ) : (
                  town.name
                )}
              </h2>
              <p className="mt-2 leading-7 text-muted">{town.text}</p>
              {"href" in town && town.href && town.href !== "/" ? (
                <p className="mt-3 text-sm font-semibold text-moss">
                  <Link href={town.href}>See tree service in {town.name}, ME</Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <article className="prose-site mx-auto max-w-3xl px-4 pb-6">
        <h2>Surrounding Penobscot County</h2>
        <p>
          We also connect homeowners in surrounding Penobscot County communities with
          local tree pros when the site is reachable and a pro covers the work. That
          includes tree removal, trimming, stump grinding, urgent storm-damage
          requests, and lot clearing. Use the
          form and name the town. If you already know you need a specific service,
          start with{" "}
          <Link href="/tree-removal-bangor">tree removal</Link>,{" "}
          <Link href="/emergency-tree-service-bangor">storm-damage tree help</Link>, or{" "}
          <Link href="/contact">contact</Link>.
        </p>
      </article>
      <section className="mx-auto max-w-3xl px-4 pb-6" aria-labelledby="more-services">
        <h2 id="more-services" className="font-display text-2xl text-pine">
          More services across these towns
        </h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          <li>
            <Link href="/lot-clearing-bangor" className="font-semibold text-moss underline">
              Lot clearing in Bangor and nearby towns
            </Link>
          </li>
          <li>
            <Link href="/hazardous-ash-tree-removal-bangor" className="font-semibold text-moss underline">
              Hazardous ash tree removal
            </Link>
          </li>
          <li>
            <Link href="/maine-tree-guides" className="font-semibold text-moss underline">
              Central and Eastern Maine tree guides
            </Link>
          </li>
          {townPages.map((town) => (
            <li key={town.href}>
              <Link href={town.href} className="font-semibold text-moss underline">
                Tree service in {town.name}, ME
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Faq items={faqs} heading="Service area questions" />
      <QuoteSection
        source="/service-areas"
        heading="Get a free estimate in your town"
        intro="Choose your city on the form. If you are nearby but not listed, pick the Penobscot County option and name the town in the job details."
      />
    </>
  );
}
