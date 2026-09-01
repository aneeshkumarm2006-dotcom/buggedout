import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** robots.txt — keeps crawlers off the crew console and the API surface. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/region-blocked"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
