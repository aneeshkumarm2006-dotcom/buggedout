import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Geo gate. Visitors from a blocked country get the /region-blocked page
 * instead of the site; API calls get a 403 JSON body.
 *
 * The country comes from whatever CDN sits in front of us — Vercel and
 * Cloudflare both stamp the resolved country on every request, so there is no
 * lookup and no latency cost. If NO header is present (plain `next start`, a
 * bare Node host, local dev) we FAIL OPEN and let the request through: better
 * to serve everyone than to lock the whole world out of an unproxied deploy.
 *
 * Configure with BLOCKED_COUNTRIES (comma-separated ISO 3166-1 alpha-2).
 * Defaults to Colombia.
 */
const BLOCKED = new Set(
  (process.env.BLOCKED_COUNTRIES ?? "CO")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean),
);

const BLOCK_PAGE = "/region-blocked";

// /admin is password-gated and is how the crew reads sign-ups; keep it
// reachable so the geo rule can never lock the owners out of their own data.
const EXEMPT_PREFIXES = [BLOCK_PAGE, "/admin", "/api/admin"];

function countryOf(request: NextRequest): string | null {
  const h = request.headers;
  const raw =
    h.get("x-vercel-ip-country") ?? // Vercel
    h.get("cf-ipcountry") ?? // Cloudflare
    h.get("x-geo-country") ?? // generic reverse proxy
    null;

  // Cloudflare sends XX for anonymised/unknown clients, T1 for Tor exits.
  if (!raw || raw === "XX" || raw === "T1") return null;
  return raw.toUpperCase();
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (EXEMPT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  // Outside production, ?__geo=CO simulates a visitor so the block page can be
  // checked locally. Ignored on the real site so nobody can spoof their way in
  // or out of the gate.
  const country =
    (process.env.NODE_ENV !== "production" && searchParams.get("__geo")?.toUpperCase()) ||
    countryOf(request);

  if (!country || !BLOCKED.has(country)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { ok: false, error: "BuggedOut.com is not available in your region." },
      { status: 403 },
    );
  }

  // Redirect rather than rewrite: a rewrite leaves the browser URL on the
  // original path, so the client-side chrome check still thinks it is on a
  // normal page and renders a nav whose every link bounces back here.
  const response = NextResponse.redirect(new URL(BLOCK_PAGE, request.url));
  response.headers.set("x-robots-tag", "noindex, nofollow");
  // Per-visitor answer — never let a CDN cache the block for everyone else.
  response.headers.set("cache-control", "no-store");
  return response;
}

export const config = {
  // Everything except Next internals and static files in /public.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|images|.*\\.[\\w]+$).*)"],
};
