import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { townPages } from "@/lib/towns";

// /thank-you is intentionally excluded (noindex conversion page).
const paths = [
  "/",
  "/tree-removal-bangor",
  "/tree-trimming-bangor",
  "/stump-grinding-bangor",
  "/emergency-tree-service-bangor",
  "/lot-clearing-bangor",
  "/hazardous-ash-tree-removal-bangor",
  "/eastern-white-pine-removal-bangor",
  "/maine-tree-guides",
  "/service-areas",
  ...townPages.map((town) => town.href),
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
