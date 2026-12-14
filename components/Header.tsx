"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/Icon";
import { NAV, SITE, type NavEntry } from "@/lib/site";

// Same-site paths go through next/link; product URLs open in a new tab.
function NavLink({ href, external, className, children, onClick }: {
  href: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: MouseEvent) => void;
}) {
  if (external) {
    return <a className={className} href={href} target="_blank" rel="noopener" onClick={onClick}>{children}</a>;
  }
  return <Link className={className} href={href} onClick={onClick}>{children}</Link>;
}

function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Three bars that fold into a cross while the menu is open (see .nav-toggle).
function Burger() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

// Enter and Space fire clicks with no pointer behind them.
const byKeyboard = (e: MouseEvent) => e.detail === 0;

function Menu({ entry, id, onPick }: { entry: NavEntry; id: string; onPick: (e: MouseEvent) => void }) {
  const { items, feature } = entry.menu!;
  return (
    <div className="mega" id={id}>
      <ul className="mega-list">
        {items.map((item, i) => (
          <li key={item.href}>
            <NavLink className="mega-item" href={item.href} external={item.external} onClick={onPick}>
              <span className={`rank${i === 0 ? " top" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="mega-label">{item.label}</span>
                <span className="mega-desc">{item.desc}</span>
              </span>
            </NavLink>
          </li>
        ))}
        <li>
          <Link className="mega-overview" href={entry.href} onClick={onPick}>
            All of {entry.label} <Icon name="arrow" />
          </Link>
        </li>
      </ul>
      <NavLink className="mega-feature" href={feature.href} external={feature.external} onClick={onPick}>
        <span className="meta">{feature.kicker}</span>
        <span className="mega-feature-title">{feature.title}</span>
        <span className="mega-feature-body">{feature.body}</span>
        <span className="link">{feature.cta} <Icon name="arrow" /></span>
      </NavLink>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [instant, setInstant] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  // Animation is for the first open and the final close. Keyboard use, and
  // moving from one open menu to the next, switch instantly.
  const showMenu = (next: string | null, keyboard = false) => {
    window.clearTimeout(hoverTimer.current);
    setInstant(keyboard || (!!menu && !!next && menu !== next));
    setMenu(next);
  };

  // The panel grows from the trigger that opened it.
  useLayoutEffect(() => {
    const nav = navRef.current;
    const trigger = menu && nav?.querySelector(`[aria-controls="menu-${menu}"]`);
    const panel = menu && document.getElementById(`menu-${menu}`);
    if (!nav || !trigger || !panel) return;
    const t = trigger.getBoundingClientRect();
    panel.style.transformOrigin = `${t.left + t.width / 2 - nav.getBoundingClientRect().left}px 0`;
  }, [menu]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything after navigating.
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!open && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menu) {
        navRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="menu-${menu}"]`)?.focus();
        setInstant(true);
        setMenu(null);
      } else {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current?.contains(e.target as Node)) return;
      setInstant(false);
      setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, menu]);

  // Hover opens on devices that can hover. The first menu waits a beat, so a
  // pointer just passing through opens nothing; once one is open its neighbours
  // open at once. Closing has a grace period to let the pointer reach the panel.
  const canHover = () => window.matchMedia("(hover: hover) and (min-width: 1021px)").matches;
  const hoverOpen = (key: string) => {
    if (!canHover()) return;
    window.clearTimeout(hoverTimer.current);
    if (menu === key) return;
    if (menu) showMenu(key || null);
    else if (key) hoverTimer.current = window.setTimeout(() => showMenu(key), 80);
  };
  const hoverClose = () => {
    if (!canHover()) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => showMenu(null), 160);
  };

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " nav-open" : ""}${menu ? " menu-open" : ""}`}>
        <div className="container">
          <div className="nav" ref={navRef} data-instant={instant || undefined} onMouseLeave={hoverClose}>
            <Link className="brand" href="/" aria-label="BeamX Solutions home">
              <img src="/assets/logo-colour.png" alt="BeamX Solutions" width={260} height={118} />
            </Link>
            <nav aria-label="Main">
              <ul className="nav-links" id="nav-links">
                {NAV.map((entry) => {
                  const key = entry.href.slice(1);
                  if (!entry.menu) {
                    return (
                      <li key={entry.href} className={entry.mobileOnly ? "nav-mobile-only" : undefined} onMouseEnter={() => hoverOpen("")}>
                        {entry.external ? (
                          <a href={entry.href} target="_blank" rel="noopener">{entry.label}</a>
                        ) : (
                          <Link href={entry.href} aria-current={isCurrent(entry.href) ? "page" : undefined}>{entry.label}</Link>
                        )}
                      </li>
                    );
                  }
                  const isOpen = menu === key;
                  return (
                    <li key={entry.href} className={`has-menu${isOpen ? " is-open" : ""}`} onMouseEnter={() => hoverOpen(key)} onMouseLeave={() => window.clearTimeout(hoverTimer.current)}>
                      <button
                        type="button"
                        className="nav-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`menu-${key}`}
                        data-current={isCurrent(entry.href) || undefined}
                        // With a mouse, hover has already opened it: a click must not shut it again.
                        onClick={(e) => showMenu(isOpen && (byKeyboard(e) || !canHover()) ? null : key, byKeyboard(e))}
                      >
                        {entry.label} <Chevron />
                      </button>
                      <Menu entry={entry} id={`menu-${key}`} onPick={(e) => showMenu(null, byKeyboard(e))} />
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="nav-cta">
              <Link className="nav-talk" href="/contact" onMouseEnter={() => hoverOpen("")}>
                <img src="/assets/obinna-headshot.jpeg" alt="" width={28} height={28} />
                Talk to us
              </Link>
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
                <Burger />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
