"use client";

import type { MouseEvent } from "react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { HeroWebgl } from "@/components/ui/hero-webgl";
import { HERO_METRICS, WHATSAPP_URL } from "@/data/site-content";

type HeroSectionProps = {
  onAnchorClick: (e: MouseEvent<HTMLAnchorElement>, href: string) => void;
};

export function HeroSection({ onAnchorClick }: HeroSectionProps) {
  return (
    <section id="hero" className="hero grain">
      <HeroWebgl />
      <div className="hero-tint" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <i className="kicker-line" />
            <span className="pulse" />
            Brand Strategy &amp; Digital Marketing
          </p>
          <h1>
            <span className="line">
              <span className="line-inner">Charged with ideas.</span>
            </span>
            <span className="line">
              <span className="line-inner">
                Powered by <em>strategy.</em>
              </span>
            </span>
          </h1>
          <p className="lead">
            Your vision. Our engine for visibility, engagement, and measurable growth.
          </p>
          <div className="actions-row">
            <a
              className="cta"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <a
              className="cta cta-secondary"
              href="#work"
              onClick={(e) => onAnchorClick(e, "#work")}
            >
              See Campaign Results
            </a>
          </div>
          <div className="hero-metrics">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <div className="hero-metric-val">{metric.value}</div>
                <div className="hero-metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-showcase">
          <BrandLogo
            wrapperClassName="hero-logo-png"
            fallbackText="STL"
            alt="Socio Theory Lab — Ideas. Culture. Influence. Growth."
            size={480}
            priority
          />
        </div>
      </div>
      <div className="hero-scroll-cue" aria-hidden="true">
        <span className="mouse" /> Scroll the story
      </div>
    </section>
  );
}
