import Image from "next/image";
import type { SitePhoto } from "@/lib/photos";

export function MainePhoto({
  photo,
  priority = false,
  aspect = "aspect-[4/3]",
  showCaption = true,
  sizes = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw",
}: {
  photo: SitePhoto;
  priority?: boolean;
  aspect?: string;
  showCaption?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
      <div className={`relative ${aspect} w-full`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover"
        />
      </div>
      {showCaption ? (
        <figcaption className="px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-pine">{photo.caption}</span>
          {photo.credit ? (
            <span className="block text-xs">
              Photo:{" "}
              {photo.creditUrl ? (
                <a href={photo.creditUrl} rel="noopener noreferrer" target="_blank">
                  {photo.credit}
                </a>
              ) : (
                photo.credit
              )}
              {photo.license ? `, ${photo.license}` : null}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PagePhoto({ photo }: { photo: SitePhoto }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10">
      <MainePhoto
        photo={photo}
        aspect="aspect-[16/9] md:aspect-[21/9]"
        sizes="(min-width: 1024px) 992px, 100vw"
      />
    </div>
  );
}
