import { site, telHref } from "@/lib/site";
import type { SitePhoto } from "@/lib/photos";

export function PageIntro({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image?: SitePhoto;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-pine text-cream">
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt=""
            aria-hidden="true"
            width={image.width}
            height={image.height}
            loading="eager"
            decoding="async"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-pine-deep/95 via-pine-deep/85 to-pine-deep/60"
          />
        </>
      ) : null}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-sm font-bold uppercase tracking-wide text-[#f3d7a1]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight text-white md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-cream/90">{lead}</p>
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
            Call {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
