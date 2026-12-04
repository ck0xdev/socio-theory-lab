"use client";

import Image from "next/image";
import { FOUNDERS } from "@/data/site-content";

export function TeamSection() {
  return (
    <section id="team" className="grain">
      <div className="wrap">
        <div className="section-head">
          <h2>The strategists behind the story</h2>
          <p className="subtle">
            Senior leadership guiding every brief, campaign, and client partnership.
          </p>
          <div className="rule" data-rule="" />
        </div>
        <div className="grid cards-2 founders-grid">
          {FOUNDERS.map((founder) => (
            <article key={founder.name} className="card founder-card" data-reveal="">
              <div className="founder-layout">
                <div className="founder-photo">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    width={founder.imageWidth}
                    height={founder.imageHeight}
                    sizes="(max-width: 640px) 100vw, 240px"
                    loading="eager"
                    className={founder.imageClassName}
                  />
                </div>
                <div className="founder-info">
                  <div className="founder-role">{founder.role}</div>
                  <h3>{founder.name}</h3>
                  <span className="founder-rule" aria-hidden="true" />
                  <p className="subtle founder-bio">{founder.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
