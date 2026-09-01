/**
 * The one canonical origin for the live site.
 *
 * Vercel 308-redirects the apex to www (http://buggedout.com ->
 * https://buggedout.com -> https://www.buggedout.com), so www IS the canonical
 * host. Sitemap URLs, robots.txt and metadataBase all have to agree with that
 * or every entry we hand Google is a redirect it has to follow.
 */
export const SITE_URL = "https://www.buggedout.com";
