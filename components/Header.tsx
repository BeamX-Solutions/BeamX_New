"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="announce">
        <Link href="/us-expansion"><strong>US Expansion launches 1 December 2026.</strong> Set up, stay compliant and sell in the US →</Link>
      </div>
      <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " nav-open" : ""}`}>
        <div className="container nav">
          <Link className="brand" href="/" aria-label="BeamX Solutions home">
            <img src="/assets/logo-colour.png" alt="BeamX Solutions" width={260} height={118} />
          </Link>
          <nav aria-label="Main">
            <ul className="nav-links" id="nav-links">
              {NAV.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-cta">
            <Link className="nav-login" href="/contact">Contact</Link>
            <a className="btn btn-primary btn-sm" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
            <button
              ref={toggleRef}
              className="nav-toggle"
              type="button"
              aria-controls="nav-links"
              aria-expanded={open}
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
