import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";

const siteUrl = "https://example.com"; // TODO: replace with your real domain

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...caseStudies.map((c) => `/case-studies/${c.slug}`)];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
