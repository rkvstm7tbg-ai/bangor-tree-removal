import Link from "next/link";
import { ThankYouTracker } from "@/components/ThankYouTracker";
import { pageMetadata } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Thank You",
  description: "Thanks for requesting a free tree service estimate from Bangor Tree Removal.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <ThankYouTracker />
      <p className="text-sm font-bold uppercase tracking-wide text-pine">Request received</p>
      <h1 className="mt-3 font-display text-4xl text-pine">Thank you. We got your estimate request.</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        {site.name} will follow up shortly using the phone number or email you provided.
      </p>
      <div className="mt-6 rounded-xl border border-line bg-cream p-5">
        <p className="font-semibold text-pine">Need to reach us sooner, or have photos of the tree?</p>
        <p className="mt-2 leading-7 text-ink">
          Call or text{" "}
          <a href={telHref()} className="font-semibold underline">
            {site.phoneDisplay}
          </a>
          . Texting photos of the tree helps the local pro prepare a faster estimate.
        </p>
        <p className="mt-2 leading-7 text-ink">
          You can also email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          .
        </p>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={telHref()} className="rounded-md bg-gold px-4 py-3 font-bold text-pine-deep">
          Call {site.phoneDisplay}
        </a>
        <Link href="/" className="rounded-md bg-pine px-4 py-3 font-semibold text-white">
          Back to home
        </Link>
      </div>
    </section>
  );
}
