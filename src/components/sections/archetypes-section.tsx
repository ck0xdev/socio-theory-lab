"use client";

export function ArchetypesSection() {
  return (
    <section id="about" className="grain">
      <div className="wrap split-layout">
        <div>
          <div className="section-head">
            <h2>Every great brand starts with untapped potential</h2>
            <p className="subtle">
              We listen deeper than most agencies — then align strategy, creative, and
              performance around your commercial goals.
            </p>
            <div className="rule" data-rule="" />
          </div>
          <h3 className="subtle" style={{ marginBlockStart: "1.5rem" }}>
            Where does your brand stand today?
          </h3>
        </div>
        <div className="grid cards-2">
          <div className="archetype" data-reveal="">
            <span className="arch-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M44 34a20 20 0 1 1-14-19 16 16 0 0 0 14 19z"
                />
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M50 12l1.6 4.4L56 18l-4.4 1.6L50 24l-1.6-4.4L44 18l4.4-1.6z"
                />
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="56"
                  cy="34"
                  r="2"
                />
              </svg>
            </span>
            <h3>The Dreamer</h3>
            <p className="subtle">
              Big vision, no roadmap — we bring structure and visibility.
            </p>
          </div>
          <div className="archetype" data-reveal="">
            <span className="arch-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <polygon
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  points="34 6 16 36 30 36 26 58 48 26 33 26 38 6"
                />
              </svg>
            </span>
            <h3>The Disruptor</h3>
            <p className="subtle">
              Bold energy needing focus — we turn it into campaigns that convert.
            </p>
          </div>
          <div className="archetype" data-reveal="">
            <span className="arch-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M8 32s9-16 24-16 24 16 24 16-9 16-24 16S8 32 8 32z"
                />
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="32"
                  cy="32"
                  r="8"
                />
              </svg>
            </span>
            <h3>The Understated One</h3>
            <p className="subtle">
              Strong at your craft, rarely seen — we build confident online presence.
            </p>
          </div>
          <div className="archetype" data-reveal="">
            <span className="arch-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M32 6c8 6 12 16 12 24l-4 10H24l-4-10c0-8 4-18 12-24z"
                />
                <circle
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  cx="32"
                  cy="24"
                  r="5"
                />
                <path
                  data-draw=""
                  pathLength={1}
                  strokeDasharray="1"
                  d="M26 46l-4 10M38 46l4 10M32 48v10"
                />
              </svg>
            </span>
            <h3>The Ready One</h3>
            <p className="subtle">
              Groundwork complete — we plug in strategy and execution to scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
