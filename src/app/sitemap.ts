import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { caseStudies } from "@/content/projects";


export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...caseStudies.map((c) => `/case-studies/${c.slug}`)];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
