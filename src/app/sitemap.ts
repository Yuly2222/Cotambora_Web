import type { MetadataRoute } from "next";
import { programs, siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...programs.map((program) => ({
      url: `${siteConfig.url}/servicios/${program.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["privacidad", "terminos"].map((path) => ({
      url: `${siteConfig.url}/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
