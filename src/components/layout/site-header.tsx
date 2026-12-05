"use client";

import type { MouseEvent, RefObject } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { NAV_LINKS, WHATSAPP_URL } from "@/data/site-content";

type SiteHeaderProps = {
  headerRef: RefObject<HTMLElement | null>;
  menuOpen: boolean;
  activeNavId: string;
  showPackages?: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onAnchorClick: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
};

export function SiteHeader({
  headerRef,
  menuOpen,
  activeNavId,
  showPackages = false,
  onToggleMenu,
  onCloseMenu,
  onAnchorClick,
}: SiteHeaderProps) {
  const navLinks = showPackages
    ? [
        ...NAV_LINKS.slice(0, 3),
        { href: "#packages", label: "Packages" },
        ...NAV_LINKS.slice(3),
      ]
    : NAV_LINKS;
  return (
    <header ref={headerRef} className="site-header" id="siteHeader">
      <div className="wrap nav">
        <a
          className="brand"
          href="#hero"
          aria-label="Socio Theory Lab home"
          onClick={(e) => onAnchorClick(e, "#hero")}
        >
          <BrandLogo
            wrapperClassName="brand-logo-wrap"
            fallbackText="S"
            alt="Socio Theory Lab logo"
            size={42}
            priority
          />
          <span className="brand-name">Socio Theory Lab</span>
        </a>
        <div className="nav-right">
          <nav
            className={`menu${menuOpen ? " open" : ""}`}
            id="primaryMenu"
            aria-label="Primary"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeNavId === item.href.slice(1) ? "active" : undefined}
                onClick={(e) => onAnchorClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="menu-cta"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCloseMenu}
            >
              Let&apos;s Chat
            </a>
          </nav>
          <a
            className="nav-cta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let&apos;s Chat
          </a>
          <button
            className="nav-toggle"
            id="navToggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primaryMenu"
            aria-label="Toggle navigation"
            onClick={onToggleMenu}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
