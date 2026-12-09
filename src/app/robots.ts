import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // dev y test (VERCEL_ENV=preview) no deben aparecer en Google.
    rules:
      process.env.VERCEL_ENV === "production"
        ? { userAgent: "*", allow: "/" }
        : { userAgent: "*", disallow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
