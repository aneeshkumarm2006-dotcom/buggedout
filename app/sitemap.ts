import type { MetadataRoute } from "next";
import { EVENTS } from "@/lib/events";
import { SITE_URL } from "@/lib/site";

/**
 * XML sitemap, served at /sitemap.xml.
 *
 * Only publicly indexable pages belong here. Deliberately excluded:
 *   /admin, /admin/login  — password-gated crew console
 *   /api/*                — not pages
 *   /region-blocked       — served with x-robots-tag: noindex by the geo gate
 *
 * Event detail pages are derived from EVENTS, so adding an event to
 * lib/events.ts puts it in the sitemap on the next build with no edit here.
 */

// Bump this when page copy or the event lineup materially changes. A date that
// moves on every deploy teaches Google to ignore the field, so it is a manual
// constant rather than `new Date()`.
const LAST_CONTENT_UPDATE = new Date("2026-08-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/events`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const eventPages: MetadataRoute.Sitemap = EVENTS.map((event) => ({
    url: `${SITE_URL}/events/${event.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...eventPages];
}
