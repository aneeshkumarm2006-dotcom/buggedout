"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Primary nav links (desktop bar + mobile drawer). Hash links are prefixed with
// "/" so they resolve to the home sections from any route.
const LINKS: [string, string][] = [
  ["/#about", "About"],
  ["/#features", "How It Works"],
  ["/#events", "Events"],
  ["/#trailer", "Trailer"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header>
        <div className="navbar">
          <div className="navbar-top">
            <button
              className="menu-btn"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>

            <Link href="/" className="logo-link" aria-label="BuggedOut home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/comingsoon.webp"
                alt="BuggedOut"
                className="nav-logo"
              />
            </Link>

            <nav className="desktop-nav">
              {LINKS.map(([href, label]) => (
                <a href={href} key={href}>
                  {label}
                </a>
              ))}
              <Link href="/contact">Contact</Link>
            </nav>

            <a href="/#signup" className="signup-btn">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/winuptosqr.webp"
                alt=""
                className="signup-btn-image"
              />
              <span>Sign Up</span>
            </a>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? " active" : ""}`}>
        <button className="close-menu" aria-label="Close Menu" onClick={close}>
          ✕
        </button>
        {LINKS.map(([href, label]) => (
          <a href={href} key={href} onClick={close}>
            {label}
          </a>
        ))}
        <Link href="/contact" onClick={close}>
          Contact
        </Link>
        <a href="/#signup" onClick={close}>
          Sign Up
        </a>
        <Link href="/privacy-policy" onClick={close}>
          Privacy Policy
        </Link>
      </div>
    </>
  );
}
