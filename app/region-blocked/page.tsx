import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Not Available In Your Region | BuggedOut.com",
  robots: { index: false, follow: false },
};

export default function RegionBlocked() {
  return (
    <section
      className="page-top"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span className="eyebrow">Region Restricted</span>
      <h1 className="display" style={{ fontSize: "var(--text-4xl)" }}>
        Not Available Here
      </h1>
      <p className="sub">
        BuggedOut.com isn&apos;t available in your country right now. The arena
        just doesn&apos;t open in this region yet.
      </p>
      <p className="sub" style={{ fontSize: "var(--text-lg)" }}>
        Think this is a mistake? Email{" "}
        <a href="mailto:support@buggedout.com">support@buggedout.com</a> or find
        us on Instagram.
      </p>
      <div style={{ marginTop: "var(--space-5)" }}>
        <a
          className="btn btn-ghost"
          href="https://www.instagram.com/buggedoutevents"
          target="_blank"
          rel="noreferrer"
        >
          @buggedoutevents
        </a>
      </div>
    </section>
  );
}
