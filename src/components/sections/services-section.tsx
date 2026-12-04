"use client";

export function ServicesSection() {
  return (
    <section id="services" className="alt grain">
      <div className="wrap">
        <div className="section-head">
          <h2>Full-stack brand &amp; performance marketing</h2>
          <p className="subtle">
            Four integrated pillars built to grow authority and measurable demand.
          </p>
          <div className="rule" data-rule="" />
        </div>
        <div className="service-matrix">
          <div className="service-item" data-reveal="">
            <span className="svc-scene" aria-hidden="true">
              <svg viewBox="0 0 84 76">
                <rect
                  data-grow=""
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="14"
                  y="14"
                  width="56"
                  height="42"
                  rx="4"
                />
                <path data-draw="" pathLength={1} strokeDasharray="1" d="M14 26h56" />
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="20"
                  cy="20"
                  r="1.6"
                />
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="26"
                  cy="20"
                  r="1.6"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="20"
                  y="32"
                  width="28"
                  height="4"
                  rx="2"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="20"
                  y="40"
                  width="20"
                  height="4"
                  rx="2"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="20"
                  y="48"
                  width="36"
                  height="3"
                  rx="1.5"
                />
              </svg>
            </span>
            <h3>Build Your Brand</h3>
            <p>Branding, strategy, and website.</p>
            <span className="svc-index" aria-hidden="true">
              01
            </span>
          </div>
          <div className="service-item" data-reveal="">
            <span className="svc-scene" aria-hidden="true">
              <svg viewBox="0 0 84 76">
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="12"
                  y="58"
                  width="12"
                  height="10"
                  rx="1"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="30"
                  y="46"
                  width="12"
                  height="22"
                  rx="1"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="48"
                  y="30"
                  width="12"
                  height="38"
                  rx="1"
                />
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="66"
                  y="14"
                  width="12"
                  height="54"
                  rx="1"
                />
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M14 44c10-14 22-22 38-28"
                />
                <path data-draw="" pathLength={1} strokeDasharray="1" d="M46 14h8v8" />
              </svg>
            </span>
            <h3>Drive Sales</h3>
            <p>Performance marketing, WhatsApp, and email.</p>
            <span className="svc-index" aria-hidden="true">
              02
            </span>
          </div>
          <div className="service-item" data-reveal="">
            <span className="svc-scene" aria-hidden="true">
              <svg viewBox="0 0 84 76">
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="42"
                  cy="38"
                  r="22"
                />
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M20 38h44M42 16c-8 6-8 38 0 44M42 16c8 6 8 38 0 44"
                />
                <g className="orbit-group">
                  <circle cx="42" cy="12" r="3" fill="currentColor" stroke="none" />
                  <ellipse
                    cx="42"
                    cy="38"
                    rx="34"
                    ry="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    opacity="0.65"
                  />
                </g>
              </svg>
            </span>
            <h3>Be Seen Everywhere</h3>
            <p>Social media, SEO, influencers, and PR.</p>
            <span className="svc-index" aria-hidden="true">
              03
            </span>
          </div>
          <div className="service-item" data-reveal="">
            <span className="svc-scene" aria-hidden="true">
              <svg viewBox="0 0 84 76">
                <rect
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  x="16"
                  y="18"
                  width="52"
                  height="40"
                  rx="6"
                />
                <polygon
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  points="36 28 52 38 36 48"
                />
                <circle
                  className="scene-pulse"
                  cx="68"
                  cy="12"
                  r="7"
                  fill="currentColor"
                  stroke="none"
                  opacity="0.5"
                />
                <circle
                  className="scene-pulse"
                  cx="14"
                  cy="62"
                  r="5"
                  fill="currentColor"
                  stroke="none"
                  opacity="0.35"
                  style={{ animationDelay: "1.2s" }}
                />
              </svg>
            </span>
            <h3>Make it Memorable</h3>
            <p>Reels, events, podcasts, and photoshoots.</p>
            <span className="svc-index" aria-hidden="true">
              04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
