import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { PagePhoto } from "@/components/MainePhoto";
import { TrustBar } from "@/components/TrustBar";
import { photos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({  title: "About Bangor Tree Removal",
  description:
    "Bangor Tree Removal is a local referral service connecting Bangor, Maine homeowners with independent local tree pros. Free estimates and clear scopes for removal, trimming, and storm work.",
  path: "/about",
});

const faqs = [
  {
    question: "How do I check that a Maine arborist is licensed?",
    answer:
      "Ask to see the license on site. Maine licenses individuals, not company names, and the licensed arborist should be on the job when regulated tree work is underway. The Maine Department of Agriculture, Conservation and Forestry can confirm a license at 207-287-4515.",
  },
  {
    question: "What insurance should I ask for?",
    answer:
      "Ask for a certificate of liability insurance before work starts. Maine’s arborist rules set a minimum liability level for licensed arborists, and you should still see current proof. If a crew cannot show it, do not let the work begin.",
  },
  {
    question: "Do you give written estimates?",
    answer:
      "Yes. The estimate from the local pro states the trees or stumps included, cleanup, and whether grinding or haul-away is extra. If the tree turns out to be hollow or hung up in a way that was not visible, the pro should talk with you before the scope changes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageIntro
        eyebrow="About"
        title="Connecting Bangor Homeowners with Local Tree Pros"
        lead="Bangor Tree Removal is a local referral service for homeowners who want a hazardous tree handled correctly, a fair estimate, and a yard they can use when the truck leaves."
        image={photos.graftonBirches}
      />
      <TrustBar />
      <PagePhoto photo={photos.graftonBirches} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">
        <h2>How Bangor Tree Removal works</h2>
        <p>
          Most calls come from people living with one problem tree: a pine over the
          kids’ rooms, an ash that dropped bark on the lawn, a maple that split in the
          last wind, or a stump that has outlasted two mowers. Bangor Tree Removal
          connects those homeowners with independent local tree service professionals
          who handle removals, pruning, stump grinding, lot edges, and storm debris in
          Bangor and the towns around it. We do not perform the tree work ourselves.
          Requests are for residential and light commercial yard work, not utility line
          clearance and not city forestry contracts.
        </p>
        <h2>How a job usually goes</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7">
          <li>You call or send the form with the town and what you need done.</li>
          <li>A local tree pro schedules a free estimate and looks at the tree, access, and targets.</li>
          <li>You get a scope for removal, pruning, grinding, storm work, or clearing.</li>
          <li>The crew completes the work and leaves the site according to that scope.</li>
        </ol>
        <h2>Local knowledge that changes the plan</h2>
        <p>
          Bangor’s tree rules, ash problems, and storm history are part of the job.
          Public street trees need city permission. Private trees are the owner’s
          responsibility, including trees the city flags as a hazard. Emerald ash borer
          pressure from the Hermon detection changed how many owners look at ash.
          Nor’easters and ice still decide which limbs fail first. Local tree pros use
          that context when recommending pruning versus removal.
        </p>
        <h2>Licensed and insured local pros</h2>
        <p>
          Maine requires a license for felling trees in developed areas, climbing to
          prune, and other listed arborist tasks. Stump grinding alone is treated
          differently under that licensing definition, and pesticide treatments need a
          separate applicator license. Our guidance is simple: regulated tree work
          should be done by licensed and insured arborist crews, and you should ask the
          provider to see the paperwork before work starts. That is the same standard
          you should use with any company you invite onto the property.
        </p>
        <h2>What a good local pro will tell you plainly</h2>
        <ul>
          <li>If a tree can stay with pruning, they will say that.</li>
          <li>If a tree should come down, they will say why.</li>
          <li>If the tree belongs to the city, they will point you to Bangor Forestry.</li>
          <li>If a line is involved, the utility comes first.</li>
        </ul>
        <p>
          Ready to talk through a tree? Call, use the form below, or visit{" "}
          <Link href="/contact">contact</Link>, or read the{" "}
          <Link href="/service-areas">service area</Link> notes for your town.
        </p>
      </article>
      <Faq items={faqs} heading="Hiring a tree service in Maine" />
      <QuoteSection source="/about" heading="Request a free estimate" />
    </>
  );
}
