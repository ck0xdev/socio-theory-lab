"use client";

import { STATS } from "@/data/site-content";

export function ResultsSection() {
  return (
    <section id="work" className="alt grain">
      <div className="wrap">
        <div className="section-head">
          <h2>Results that speak for themselves</h2>
          <p className="subtle">
            Verified campaign reach and engagement across client accounts.
          </p>
          <div className="rule" data-rule="" />
        </div>
        <div className="stat-band">
          {STATS.map((stat, index) => (
            <div key={`${stat.label}-${index}`} className="stat-cell" data-reveal="">
              <p className="subtle" style={{ margin: 0 }}>
                {stat.label}
              </p>
              <div className="stat">{stat.value}</div>
              <div className="stat-bar">
                <i data-fill="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
