import type { Metadata } from "next";
import { site } from "@/lib/site";

export const ogImage = {
  url: "/images/og-bangor-tree-removal.jpg",
  width: 1200,
  height: 630,
  alt: "Tree worker looking up at a large dead tree leaning toward a white house",
};

/**
 * Builds per-page metadata with a unique Open Graph / Twitter card.
 * Without this, every route inherits the homepage OG tags from the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const url = path === "/" ? site.url : `${site.url}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: socialTitle,
      description,
      url,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
  };
}
