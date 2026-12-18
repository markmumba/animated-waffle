"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import type { NavLink } from "@/lib/data/cms";
import { Logo } from "./Logo";

/** True when `href` is the current page or a page inside that section. */
function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Solid header across the page. On wide screens the links sit in the bar; at 1280px and
 * below a Menu button opens a panel underneath it. Escape closes the panel
 * and puts focus back on the button.
 */
export function SiteHeader({ mainNav, donateHref }: { mainNav: NavLink[]; donateHref: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    // The keydown listener only catches Escape bubbling up from the links and buttons inside.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div className="header-bar" onKeyDown={closeOnEscape}>
      <header className="site-header">
        <Logo />
        <nav className="nav" aria-label="Main">
          {mainNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link className="icon-btn" href="/search" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="#111111" strokeWidth="2" />
              <path d="M12 12 L16 16" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
          <Link className="btn btn--primary btn--sm" href={donateHref}>
            Donate
          </Link>
          <button
            ref={menuButton}
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
              {open ? (
                <path d="M2 0 L14 12 M14 0 L2 12" stroke="#fff" strokeWidth="2" />
              ) : (
                <path d="M0 1h16M0 6h16M0 11h16" stroke="#fff" strokeWidth="2" />
              )}
            </svg>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <nav id="site-menu" className="menu-panel" aria-label="Main menu" hidden={!open}>
        <ul>
          <li>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>
              Home
            </Link>
          </li>
          {mainNav.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/accessibility"
              aria-current={pathname === "/accessibility" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Accessibility options
            </Link>
          </li>
        </ul>
        <Link className="btn btn--primary" href={donateHref} onClick={() => setOpen(false)}>
          Donate
        </Link>
      </nav>
    </div>
  );
}
