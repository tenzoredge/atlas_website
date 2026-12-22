import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export const dynamic = "force-static";

const ROUTES = [
  "/",
  "/features/",
  "/for-service-companies/",
  "/for-internal-it/",
  "/demo/",
  "/pricing/",
  "/contact/",
  "/about/",
  "/privacy/",
  "/terms/",
  "/cookies/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: new URL(route, siteConfig.siteUrl).toString(),
    lastModified,
    changeFrequency: route === "/" || route === "/demo/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/demo/" ? 0.9 : 0.7,
  }));
}
