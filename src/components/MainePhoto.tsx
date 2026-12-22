import type { SitePhoto } from "@/lib/photos";

export function MainePhoto({
  photo,
  priority = false,
  aspect = "aspect-[4/3]",
  showCaption = true,
  sizes,
}: {
  photo: SitePhoto;
  priority?: boolean;
  aspect?: string;
  showCaption?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        className={`${aspect} w-full object-cover`}
      />
      {showCaption ? (
        <figcaption className="px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-pine">{photo.caption}</span>
          <span className="block text-xs">
            Photo:{" "}
            <a href={photo.creditUrl} rel="noopener noreferrer" target="_blank">
              {photo.credit}
            </a>
            , {photo.license}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PagePhoto({ photo }: { photo: SitePhoto }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10">
      <MainePhoto photo={photo} aspect="aspect-[16/9] md:aspect-[21/9]" />
    </div>
  );
}
