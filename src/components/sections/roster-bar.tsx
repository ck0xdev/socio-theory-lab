"use client";

import { ROSTER_CLIENTS } from "@/data/site-content";

export function RosterBar() {
  return (
    <div className="roster-bar" aria-label="Clients we've grown">
      <span className="roster-title">Brands we&apos;ve grown</span>
      <div className="roster-viewport">
        <div className="roster-track" id="rosterTrack">
          {ROSTER_CLIENTS.map((client) => (
            <span key={client} className="roster-item">
              {client}
            </span>
          ))}
          <span aria-hidden="true" style={{ display: "contents" }}>
            {ROSTER_CLIENTS.map((client) => (
              <span key={`dup-${client}`} className="roster-item">
                {client}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
