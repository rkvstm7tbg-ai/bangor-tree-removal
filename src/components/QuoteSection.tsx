import { LeadForm } from "@/components/LeadForm";
import { site, telHref } from "@/lib/site";

export function QuoteSection({
  source,
  heading = "Get a free tree service estimate",
  intro = "Tell us the city, what the tree is doing, and how we should reach you. Photos help if you can text them after we reply.",
}: {
  source: string;
  heading?: string;
  intro?: string;
}) {
  return (
    <section id="quote" className="scroll-mt-28 bg-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-pine">Free estimates</p>
          <h2 className="mt-2 font-display text-3xl text-pine">{heading}</h2>
          <p className="mt-3 leading-7 text-muted">{intro}</p>
          <p className="mt-5 text-lg font-semibold text-pine">
            Prefer to talk?{" "}
            <a href={telHref()} className="underline">
              {site.phoneDisplay}
            </a>
          </p>
          <ul className="mt-5 grid gap-2 text-sm text-ink">
            <li>Free estimates for removal, trimming, grinding, and storm work</li>
            <li>Connect with licensed &amp; insured local pros</li>
            <li>Urgent storm-damage requests after wind, ice, and snow</li>
          </ul>
        </div>
        <div className="rounded-xl border border-line bg-paper p-5 shadow-sm">
          <LeadForm source={source} />
        </div>
      </div>
    </section>
  );
}
