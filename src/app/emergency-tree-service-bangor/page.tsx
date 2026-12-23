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

export const metadata = pageMetadata({  title: "Storm Damage Tree Removal Bangor",
  description:
    "Storm-damage tree removal in Bangor, ME for storm, ice, and wind damage. Trees on houses, cars, and driveways. Fast local response and connections with local tree pros across Brewer and Penobscot County.",
  path: "/emergency-tree-service-bangor",
});

const faqs = [
  {
    question: "A tree is on my house in Bangor. What should I do first?",
    answer:
      "If anyone is hurt, call 911. If the tree pulled down wires or is touching a line, stay clear and call the utility, then 911 if there is immediate danger. Once people and power are safe, call for emergency tree removal so the load can come off the structure.",
  },
  {
    question: "Can I get help nights and weekends after storms?",
    answer:
      "Send an urgent storm-damage request when a tree is on a home, vehicle, or the only way out of a driveway. Call with the address, what the tree is on, and whether anyone is trapped or without a safe exit. Response times depend on the local tree pro's availability and conditions.",
  },
  {
    question: "Will insurance cover emergency tree removal?",
    answer:
      "Many homeowners policies cover removal when a tree damages a covered structure, and they often limit coverage when a tree falls in the yard without hitting anything. Photograph the damage before cleanup if it is safe, and call your insurer. Ask the tree pro who does the work for a written invoice.",
  },
  {
    question: "Can I cut the tree myself to get the car out?",
    answer:
      "Do not cut a tree that is under tension, hung up, or touching wires. Storm wood springs back and rolls. If a limb only blocks the driveway and is stable on the ground, moving small pieces may be reasonable. A trunk on a car or roof is a rigging job.",
  },
];

export default function EmergencyPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Storm-Damage Tree Removal in Bangor, ME",
          description:
            "Connections with local tree pros for storm, ice, and wind damage tree removal and hazard reduction in Bangor, Maine and nearby Penobscot County towns.",
          path: "/emergency-tree-service-bangor",
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Storm-Damage Tree Removal Bangor", path: "/emergency-tree-service-bangor" },
        ])}
      />
      <PageIntro
        eyebrow="Storm-damage tree requests · Bangor, ME"
        title="Storm-Damage Tree Removal in Bangor After Wind, Ice, and Snow"
        lead="If anyone is hurt, call 911. If the tree is on a power line, stay clear and call the utility. Then call with the address and what the tree is touching so the weight can come off the house, car, or driveway."
        image={photos.whitePineCoast}
      />
      <aside className="border-b border-[#e2c48a] bg-[#f8efe3]">
        <p className="mx-auto max-w-3xl px-4 py-4 text-base font-semibold leading-7 text-ink">
          Safety first: call 911 for injuries, and call the utility before anyone approaches a tree on a line.
        </p>
      </aside>
      <TrustBar />
      <PagePhoto photo={photos.whitePineCoast} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">
        <h2>Storms that put Bangor trees on houses</h2>
        <p>
          Central Maine does not need a hurricane to drop trees. A nor’easter with
          heavy wet snow bends white pine onto roofs. Freezing rain, the same pattern
          that shut down Bangor in the Ice Storm of 1998, loads hardwood limbs until
          they snap. Summer wind takes trees with root plates already loosened by
          saturated soil along the Kenduskeag, Penjajawoc, and smaller neighborhood
          brooks. After those events, the calls that matter are the ones where a tree
          is still under load.
        </p>
        <h2>What counts as an urgent storm-damage request</h2>
        <ul>
          <li>A trunk or large limb on a roof, porch, or wall.</li>
          <li>A tree on a vehicle, or blocking the only exit from the property.</li>
          <li>A split tree still standing over a bed, sidewalk, or road.</li>
          <li>Storm-hung limbs that can fall on a door or play area.</li>
        </ul>
        <p>
          A tree lying in the back woods with nothing under it can usually wait for a
          scheduled removal. Say what is at risk when you call so the response matches
          the hazard.
        </p>
        <h2>Stay clear until the crew arrives</h2>
        <p>
          Keep children and pets inside. Do not walk under a cracked stem. Do not use
          a ladder on a roof that already has a tree on it. If wires are down, treat
          them as live even if the power is out. Versant Power and emergency services
          own that part of the scene. Tree work starts when the electrical hazard is
          controlled.
        </p>
        <h2>How storm-damage work usually proceeds</h2>
        <p>
          The first goal is to relieve pressure on the structure or free the exit.
          That may mean cutting a tree in place, lifting sections, or removing only
          what is unsafe tonight and finishing the stump and brush later. Photos help
          the insurer. If you can take them from a safe distance, do that before
          cleanup. After the hazard is down, you can schedule{" "}
          <Link href="/tree-removal-bangor">full removal</Link>,{" "}
          <Link href="/tree-trimming-bangor">crown cleanup</Link>, and{" "}
          <Link href="/stump-grinding-bangor">stump grinding</Link>.
        </p>
        <h2>Storm-damage coverage area</h2>
        <p>
          We connect homeowners with local tree pros for urgent storm-damage requests
          in Bangor, Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, and
          nearby Penobscot County roads when the property can be reached safely. During a widespread ice event, travel time depends
          on road conditions as much as distance.
        </p>
      </article>
      <Faq items={faqs} heading="Storm-damage tree questions" />
      <QuoteSection
        source="/emergency-tree-service-bangor"
        heading="Request urgent storm-damage help or a storm estimate"
        intro="If the tree is on a structure or blocking an exit, call. Use the form for storm damage that is urgent but not an active collapse."
      />
    </>
  );
}
