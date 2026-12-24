import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { MainePhoto } from "@/components/MainePhoto";
import { TrustBar } from "@/components/TrustBar";
import { photos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Tree Removal Bangor ME | Tree Service Near Bangor",
  absoluteTitle: true,
  description:
    "Tree removal and trimming in Bangor, Maine with free estimates and fast response. Connect with local tree pros in Brewer, Hampden, Orono, Old Town, and Penobscot County.",
  path: "/",
});

const faqs = [
  {
    question: "Do I need a permit to remove a tree in Bangor?",
    answer:
      "A tree that stands fully on your private lot is usually your decision, though Bangor can ask owners to deal with a private tree that has become a safety hazard. A tree in the street right-of-way or a city park is a public tree. Bangor’s ordinance requires written permission from the Public Works Director before anyone prunes or removes those trees.",
  },
  {
    question: "How fast can a local pro look at a tree in Bangor or Brewer?",
    answer:
      "Call or send the form with the city, what the tree is doing, and whether it is on a house, vehicle, or wires. Storm calls that block a driveway or rest on a structure go first. Routine removals and trimming are scheduled after an estimate.",
  },
  {
    question: "Should an ash tree come down because of emerald ash borer?",
    answer:
      "Not every ash needs removal. Emerald ash borer was found in Hermon, next to Bangor, and the city has been treating some public ash and removing hazardous ones. On private property, the useful questions are canopy dieback, bark splits, woodpecker flecking, and whether the tree can hit a house or road if it fails. A local tree pro can look at the tree and tell you whether removal, monitoring, or a conversation with a licensed pesticide applicator makes sense.",
  },
  {
    question: "Is the stump ground after removal?",
    answer:
      "Stump grinding is a separate line on the estimate unless you ask for it with the removal. Grinding is usually the cleaner finish if you want to mow, plant, or rebuild a bed. Leaving a short stump is cheaper up front and harder to live with later.",
  },
];

const services = [
  {
    href: "/tree-removal-bangor",
    title: "Tree Removal",
    text: "Dead, leaning, storm-split, and ash trees taken down on tight Bangor lots and larger Penobscot County parcels.",
  },
  {
    href: "/tree-trimming-bangor",
    title: "Tree Trimming & Pruning",
    text: "Crown cleaning, roof and driveway clearance, and corrective cuts after ice loading on pine, maple, and oak.",
  },
  {
    href: "/stump-grinding-bangor",
    title: "Stump Grinding",
    text: "Stumps ground below grade so the yard can be raked, seeded, or planted without a trip hazard.",
  },
  {
    href: "/emergency-tree-service-bangor",
    title: "Storm-Damage Tree Requests",
    text: "Trees and limbs on homes, cars, and driveways after nor’easters, ice, and summer wind.",
  },
  {
    href: "/lot-clearing-bangor",
    title: "Lot Clearing",
    text: "Selective clearing for house sites, driveways, views, and overgrown field edges around Greater Bangor.",
  },
  {
    href: "/hazardous-ash-tree-removal-bangor",
    title: "Hazardous Ash Tree Removal",
    text: "Declining ash, including emerald ash borer damage, assessed and removed when it threatens a house, road, or yard.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }])} />
      <section className="relative isolate overflow-hidden bg-pine-deep text-cream">
        <Image
          src={photos.autumnBirches.src}
          alt={photos.autumnBirches.alt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="-z-20 -scale-x-100 object-cover object-right lg:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-pine-deep/95 via-pine-deep/80 to-pine-deep/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-pine-deep/20 lg:bg-transparent"
        />
        <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#f3d7a1]">
              Bangor · Brewer · Hampden · Penobscot County
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-white md:text-5xl">
              Professional Tree Removal & Trimming in Bangor, Maine — Free Estimates, Fast Response
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-cream/90">
              Bangor Tree Removal is a local referral service that connects homeowners
              with independent local tree pros for hazardous removals, pruning, stump
              grinding, storm damage, and lot clearing. Call or send the form for a free
              estimate.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="rounded-md bg-gold px-4 py-3 font-bold text-pine-deep hover:bg-[#f0c36a]"
              >
                Get Free Quote
              </a>
              <a
                href={telHref()}
                className="rounded-md border border-white/30 px-4 py-3 font-semibold text-white hover:bg-white/10"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 hidden gap-2 text-sm text-cream/90 sm:grid sm:grid-cols-2">
              <li>Free Estimates</li>
              <li>Licensed & Insured Local Pros</li>
              <li>Local Experts</li>
              <li>Fast Response</li>
              <li>Fast Local Response</li>
            </ul>
          </div>
          <div id="quote" className="scroll-mt-28 rounded-xl bg-paper p-5 text-ink shadow-lg">
            <h2 className="font-display text-2xl text-pine">Request a free estimate</h2>
            <p className="mt-1 text-sm text-muted">Takes about a minute. We follow up by your preferred contact.</p>
            <div className="mt-4">
              <LeadForm source="/" />
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="maine-trees">
        <h2 id="maine-trees" className="font-display text-3xl text-pine">
          The trees that make Maine, Maine
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          White pine, paper birch, maple, and spruce shape yards and woodlots from Bangor
          to the coast. Local tree pros care for these trees when they are healthy and
          handle them safely when storms, age, or disease make them a hazard.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <MainePhoto photo={photos.graftonBirches} />
          <MainePhoto photo={photos.acadiaLakeshore} />
          <MainePhoto photo={photos.marshIsland} />
          <MainePhoto photo={photos.sunlitWoods} />
          <MainePhoto photo={photos.whitePineCoast} />
          <MainePhoto photo={photos.autumnBirches} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="font-display text-3xl text-pine">Tree services in Bangor and nearby towns</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          Greater Bangor lots range from narrow West Side yards to wooded acreage north of
          the city. The right crew size, drop zone, and cleanup plan depend on that access,
          the species, and what sits under the tree.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="rounded-xl border border-line bg-white p-5 hover:border-moss"
            >
              <h3 className="font-display text-2xl text-pine">{service.title}</h3>
              <p className="mt-2 leading-7 text-muted">{service.text}</p>
              <p className="mt-3 text-sm font-semibold text-moss">See {service.title.toLowerCase()}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="prose-site mx-auto max-w-3xl px-4 py-12">
          <h2>Why Bangor trees fail, and what to do before they do</h2>
          <p>
            Bangor sits where the Kenduskeag meets the Penobscot, and the weather that
            moves up that valley is hard on trees. Wet snow loads white pine. January ice
            adds weight faster than limbs can shed it. Summer wind finds trees with root
            damage from construction, saturated soil along brooks, or old topping cuts.
            The Ice Storm of 1998 is still the local reference point for how quickly a
            quiet night can fill streets with broken hardwood.
          </p>
          <p>
            The city’s own canopy work puts tree cover at a little over half of Bangor,
            with more of that cover in the north and a thinner street-tree pattern in
            neighborhoods such as Capehart and the West Side. A single mature pine or
            maple on a small lot can be the whole canopy for that yard. When it leans
            toward the house, the roof, or the neighbor’s fence, waiting through another
            storm is usually the expensive choice.
          </p>
          <h2>What a free estimate covers</h2>
          <p>
            A local tree pro looks at lean, cracks, root flare, targets under the tree,
            and whether a chipper and truck can reach the work. You get a clear scope:
            what comes down or gets pruned, how debris leaves the property, and whether
            stump grinding is included. If the tree is a city street tree, the pro should
            say so. Those trees are
            not a homeowner hire; they go through Bangor Public Works.
          </p>
          <h2 id="lot-clearing">Lot clearing for building, views, and overgrown edges</h2>
          <p>
            Lot clearing is selective when you want to keep healthy trees and open a house
            site, driveway, or field edge. It is heavier when brush, storm debris, and
            poor-quality stems have taken over a parcel in Hermon, Glenburn, or rural
            Bangor. The pro walks the line you care about, marks what stays, and talks
            through access for equipment before any cutting starts. Stumps can be ground or left
            high if the next step is excavation.{" "}
            <Link href="/lot-clearing-bangor">More about lot clearing in Bangor</Link>.
          </p>
          <h2>Towns we serve</h2>
          <p>
            Besides Bangor, local tree pros serve{" "}
            <Link href="/tree-service-brewer-me">Brewer</Link>,{" "}
            <Link href="/tree-service-hampden-me">Hampden</Link>,{" "}
            <Link href="/tree-service-orono-me">Orono</Link>,{" "}
            <Link href="/tree-service-old-town-me">Old Town</Link>, Veazie,{" "}
            <Link href="/tree-service-hermon-me">Hermon</Link>, and Glenburn, plus
            surrounding Penobscot County. See all{" "}
            <Link href="/service-areas">service areas</Link>. If you are just outside that list, send the
            town name on the form and we will let you know whether a local pro can help in your area.
          </p>
        </div>
      </section>

      <Faq items={faqs} heading="Bangor tree service questions" />
      <section className="bg-pine px-4 py-10 text-center text-cream">
        <h2 className="font-display text-3xl text-white">Need a tree looked at this week?</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-cream/90">
          Free estimates for removal, trimming, stump grinding, storm damage, and lot clearing in Bangor and nearby towns.
        </p>
        <a
          href="#quote"
          className="mt-5 inline-block rounded-md bg-gold px-5 py-3 font-bold text-pine-deep hover:bg-[#f0c36a]"
        >
          Get Free Quote
        </a>
      </section>
    </>
  );
}
