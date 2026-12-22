import type { MetadataRoute } from "next";
import { caseStudyOrder, siteConfig } from "@/content/portfolio";
import { notesOrder } from "@/content/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return [
    {
      url: `${base}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudyOrder.map((slug) => ({
      url: `${base}/work/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${base}/notes`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...notesOrder.map((slug) => ({
      url: `${base}/notes/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
