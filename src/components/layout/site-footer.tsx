"use client";

import type { MouseEvent, RefObject } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { EMAIL_ADDRESS, MAPS_URL, WHATSAPP_URL } from "@/data/site-content";

type SiteFooterProps = {
  footerRef: RefObject<HTMLElement | null>;
  onAnchorClick: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
};

export function SiteFooter({ footerRef, onAnchorClick }: SiteFooterProps) {
  return (
    <footer ref={footerRef} className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <BrandLogo
                wrapperClassName="brand-logo-wrap"
                fallbackText="S"
                alt="Socio Theory Lab logo"
                size={42}
              />
              <span className="brand-name">Socio Theory Lab</span>
            </div>
            <p className="subtle">
              Charged with ideas. Powered by strategy. Brand building, content, and
              performance marketing across India and other global markets.
            </p>
          </div>
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li>
                <a href="#about" onClick={(e) => onAnchorClick(e, "#about")}>
                  Who We Help
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => onAnchorClick(e, "#services")}>
                  Services
                </a>
              </li>
              <li>
                <a href="#work" onClick={(e) => onAnchorClick(e, "#work")}>
                  Campaign Results
                </a>
              </li>
              <li>
                <a href="#onboarding" onClick={(e) => onAnchorClick(e, "#onboarding")}>
                  7-Step Process
                </a>
              </li>
              <li>
                <a href="#faqs" onClick={(e) => onAnchorClick(e, "#faqs")}>
                  FAQs
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul className="footer-links">
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp: +91 98196 89663
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  Google Maps Location
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Socio Theory Lab. All rights reserved.</span>
          <span>Ideas · Culture · Influence · Growth</span>
          <span>
            Made by{" "}
            <a
              href="https://ck0xdev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              ck0x
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
