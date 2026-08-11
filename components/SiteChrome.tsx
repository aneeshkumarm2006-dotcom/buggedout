"use client";

import { usePathname } from "next/navigation";
import Nav from "./Nav";
import Footer from "./Footer";

// The live /privacy-policy document is standalone: it ships its own minimal
// header and no site footer. /region-blocked goes bare too — every nav link
// would just bounce a blocked visitor back to the same wall.
const BARE_ROUTES = ["/privacy-policy", "/region-blocked"];

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const bare = BARE_ROUTES.includes(usePathname());

  if (bare) return <>{children}</>;

  return (
    <>
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
