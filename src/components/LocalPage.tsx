import Link from "next/link";
import type { ReactNode } from "react";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PagePhoto } from "@/components/MainePhoto";
import { PageIntro } from "@/components/PageIntro";
import { QuoteSection } from "@/components/QuoteSection";
import { TrustBar } from "@/components/TrustBar";
import type { SitePhoto } from "@/lib/photos";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { townPages } from "@/lib/towns";

export type LocalFaq = { question: string; answer: string };

export function LocalPage({
  path,
  breadcrumb,
  eyebrow,
  title,
  lead,
  photo,
  serviceName,
  serviceDescription,
  areaServed,
  faqs,
  faqHeading,
  quoteHeading,
  quoteIntro,
  related,
  children,
}: {
  path: string;
  breadcrumb: string;
  eyebrow: string;
  title: string;
  lead: string;
  photo: SitePhoto;
  serviceName: string;
  serviceDescription: string;
  areaServed?: string[];
  faqs: LocalFaq[];
  faqHeading: string;
  quoteHeading: string;
  quoteIntro: string;
  related?: { href: string; label: string }[];
  children: ReactNode;
}) {
  const crumbs =
    path.startsWith("/tree-service-")
      ? [
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: breadcrumb, path },
        ]
      : [
          { name: "Home", path: "/" },
          { name: breadcrumb, path },
        ];

  const service = serviceSchema({ name: serviceName, description: serviceDescription, path });
  const serviceWithArea = areaServed
    ? { ...service, areaServed: areaServed.map((name) => ({ "@type": "City", name })) }
    : service;

  return (
    <>
      <JsonLd data={serviceWithArea} />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageIntro eyebrow={eyebrow} title={title} lead={lead} image={photo} />
      <TrustBar />
      <PagePhoto photo={photo} />
      <article className="prose-site mx-auto max-w-3xl px-4 py-10">{children}</article>
      <Faq items={faqs} heading={faqHeading} />
      <nav aria-label="Related pages" className="mx-auto max-w-3xl px-4 pb-10">
        <h2 className="font-display text-2xl text-pine">Related pages</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {(related ?? []).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="font-semibold text-moss underline">
                {item.label}
              </Link>
            </li>
          ))}
          {townPages
            .filter((town) => town.href !== path)
            .map((town) => (
              <li key={town.href}>
                <Link href={town.href} className="font-semibold text-moss underline">
                  Tree service in {town.name}, ME
                </Link>
              </li>
            ))}
          <li>
            <Link href="/service-areas" className="font-semibold text-moss underline">
              All service areas
            </Link>
          </li>
        </ul>
      </nav>
      <QuoteSection source={path} heading={quoteHeading} intro={quoteIntro} />
    </>
  );
}
