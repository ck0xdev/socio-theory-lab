"use client";

import { MAPS_URL, WORKING_HOURS } from "@/data/site-content";

type LocationSectionProps = {
  hoursState: { day: number; open: boolean };
};

export function LocationSection({ hoursState }: LocationSectionProps) {
  return (
    <section id="location" className="grain">
      <div className="wrap split-layout">
        <div>
          <div className="section-head">
            <h2>India, UAE &amp; Remote</h2>
            <p className="subtle">
              Working with brands across India, the UAE, and remotely worldwide.
            </p>
            <div className="rule" data-rule="" />
          </div>
          <div className="actions-row" style={{ marginBlockStart: "1.25rem" }}>
            <a className="cta" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
        </div>
        <div className="card" data-reveal="">
          <div className="hours-header">
            <h3>Working Hours</h3>
            <span
              id="hoursBadge"
              className={`badge ${hoursState.open ? "open" : "closed"}`}
            >
              <span className="dot" />
              <span id="hoursText">
                {hoursState.open ? "Open now" : "Closed now"}
              </span>
            </span>
          </div>
          <div className="hours-wrap">
            <table className="hours" aria-label="Working hours">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {WORKING_HOURS.map((row) => (
                  <tr
                    key={row.day}
                    className={hoursState.day === row.dayIndex ? "today" : undefined}
                  >
                    <td>{row.day}</td>
                    <td>{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="subtle">Timings in IST. Hours may differ on public holidays.</p>
        </div>
      </div>
    </section>
  );
}
