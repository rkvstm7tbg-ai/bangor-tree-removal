import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { TrustBar } from "@/components/TrustBar";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact for a Free Tree Estimate in Bangor",
  description:
    "Contact Bangor Tree Removal Pros for a free tree removal, trimming, stump grinding, or emergency estimate in Bangor, ME and nearby Penobscot County towns.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    question: "What should I include in the first message?",
    answer:
      "Town, a phone number, what you need done, and whether the tree is on a structure or wires. A rough height and the species help. Photos can follow once we reply.",
  },
  {
    question: "How soon will someone get back to me?",
    answer:
      "Quote requests are answered as quickly as the day’s emergency calls allow. If a tree is on a house or blocking an exit, call rather than waiting on the form.",
  },
  {
    question: "Do you charge for estimates?",
    answer:
      "Estimates for tree removal, trimming, stump grinding, storm damage, and lot clearing in the Bangor service area are free.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageIntro
        eyebrow="Contact"
        title="Contact Bangor Tree Removal Pros"
        lead="Call for emergency tree service, or send the form for a free estimate on removal, trimming, stump grinding, and lot clearing in Bangor and nearby towns."
      />
      <TrustBar />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-display text-2xl text-pine">Phone</h2>
          <p className="mt-2 leading-7 text-muted">
            Click to call from a phone. Use this number for storm damage and for
            scheduling a free estimate.
          </p>
          <a href={telHref()} className="mt-4 inline-block text-xl font-bold text-pine underline">
            {site.phoneDisplay}
          </a>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-display text-2xl text-pine">Service area</h2>
          <p className="mt-2 leading-7 text-muted">
            Bangor, Brewer, Hampden, Orono, Old Town, Veazie, Hermon, Glenburn, and
            surrounding Penobscot County. Estimates are on site, so include the town
            and a way to reach you.
          </p>
          {site.email ? (
            <p className="mt-4">
              Email:{" "}
              <a className="font-semibold text-moss underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          ) : null}
        </div>
      </section>
      <Faq items={faqs} heading="Contact questions" />
      <QuoteSection
        source="/contact"
        heading="Send a free estimate request"
        intro="Full name, phone, email, city, tree details if you know them, what you need done, and how you want us to reply."
      />
    </>
  );
}
