import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { PagePhoto } from "@/components/MainePhoto";
import { TrustBar } from "@/components/TrustBar";
import { photos } from "@/lib/photos";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Stump Grinding Bangor ME",
  description:
    "Stump grinding in Bangor, Maine after tree removal or old leftover stumps. Free estimates for yards in Brewer, Hampden, Orono, and Penobscot County.",
  alternates: { canonical: "/stump-grinding-bangor" },
};

const faqs = [
  {
    question: "How deep do you grind a stump?",
    answer:
      "Most lawn stumps are ground several inches below grade so soil and seed can cover the hole. If you are digging a foundation, bed, or patio, tell us the finish depth you need. Surface roots near the stump can be chased when they sit in the mowing path.",
  },
  {
    question: "What happens to the grindings?",
    answer:
      "Grinding leaves a pile of chips and soil. Some owners use it to fill the hole and accept that the spot will settle. Others want the grindings hauled and the hole filled with clean soil. Say which finish you want when you request the estimate.",
  },
  {
    question: "Can you grind a stump close to a fence or foundation?",
    answer:
      "Often yes, with a narrower grinder or by hand-clearing around the stump first. Very tight spots still need a look. Underground utilities, irrigation, and invisible dog fences should be marked before the machine arrives.",
  },
  {
    question: "Will the stump grow back after grinding?",
    answer:
      "Grinding the stump and the upper root flare stops most species from resprouting at the old trunk. A few trees, including some poplars and willows, can sucker from remaining roots. Those suckers can be cut as they appear.",
  },
];

export default function StumpGrindingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Stump Grinding in Bangor, ME",
          description:
            "Stump grinding for residential yards and lots in Bangor, Maine and surrounding Penobscot County towns.",
          path: "/stump-grinding-bangor",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Stump Grinding Bangor", path: "/stump-grinding-bangor" },
        ])}
      />
      <PageIntro
        eyebrow="Stump grinding · Bangor, ME"
        title="Stump Grinding in Bangor, ME After Removal or Years of Waiting"
        lead="A leftover stump wrecks mowing, catches a plow, and keeps reminding you of the tree that used to be there. Grinding takes it below grade so the yard can be finished."
        image={photos.marshIsland}
      />
      <TrustBar />
      <PagePhoto photo={photos.marshIsland} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">
        <h2>Why stumps stay a problem in Bangor yards</h2>
        <p>
          After a removal, the stump is easy to postpone. Then the lawn grows around
          it, kids trip on it, and the plow operator has to swing wide every January.
          Old stumps also sprout water sprouts, hold moisture against a fence, and give
          carpenter ants a place to start. Grinding is the practical finish for a yard
          you actually use.
        </p>
        <p>
          We grind stumps left from our own removals and stumps left by earlier work,
          storms, or a tree that was cut years ago. Diameter, height, species, and
          access set the time on the job. A wide pine stump with surface roots takes
          longer than a narrow birch.
        </p>
        <h2>Access matters more than people expect</h2>
        <p>
          The grinder has to reach the stump. Measure the gate, note steps, and tell us
          if the only path crosses a septic tank, a wet lawn, or a finished patio.
          Backyards in Veazie and older Bangor streets are often tighter than lots in
          Glenburn or Hermon. If the machine cannot pass, we will say so before you
          book the day.
        </p>
        <h2>Before the grinder arrives</h2>
        <ul>
          <li>Mark sprinkler heads, invisible fences, and shallow lines you know about.</li>
          <li>Move woodpiles, play sets, and vehicles out of the path.</li>
          <li>Tell us if the stump sits on a property line.</li>
          <li>Decide whether grindings stay or get hauled.</li>
        </ul>
        <h2>After grinding</h2>
        <p>
          The hole settles as chips break down. If you want turf the same season, plan
          on topping up with soil and seed once the grindings are no longer sinking.
          Keep the spot watered like any new lawn patch. If the next step is a garden
          bed or a shed pad, grinding below the planned grade saves a second visit.
        </p>
        <p>
          Still have the tree standing? Start with{" "}
          <Link href="/tree-removal-bangor">tree removal</Link> and add grinding to the
          same estimate so the crew can plan both visits.
        </p>
      </article>
      <Faq items={faqs} heading="Stump grinding questions" />
      <QuoteSection
        source="/stump-grinding-bangor"
        heading="Get a free stump grinding estimate"
        intro="Count the stumps, note the widest one, and tell us if a gate or fence limits access."
      />
    </>
  );
}
