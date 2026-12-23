import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { gscVerification } from "@/lib/analytics";
import { localBusinessSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Tree Removal Bangor ME | Bangor Tree Removal",
    template: "%s | Bangor Tree Removal",
  },
  description:
    "Tree removal, trimming, stump grinding, and storm-damage tree requests in Bangor, Maine. Free estimates and connections with local tree pros in Brewer, Hampden, Orono, and Penobscot County.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Tree Removal Bangor ME | Bangor Tree Removal",
    description:
      "Connect with local tree pros for tree removal and trimming in Bangor, Maine. Free estimates and fast local response across Penobscot County.",
    url: site.url,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tree Removal Bangor ME | Bangor Tree Removal",
    description:
      "Connect with local tree pros for tree removal and trimming in Bangor, Maine. Free estimates and fast local response across Penobscot County.",
    images: [ogImage.url],
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
        <Analytics />
      </body>
    </html>
  );
}
