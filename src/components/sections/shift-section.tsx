"use client";

import type { RefObject } from "react";
import { SHIFT_STUCK_ITEMS, SHIFT_TARGET_ITEMS } from "@/data/site-content";

type ShiftSectionProps = {
  laptopScreenRef: RefObject<HTMLDivElement | null>;
  screenCursorRef: RefObject<HTMLDivElement | null>;
  publishBtnRef: RefObject<HTMLButtonElement | null>;
  publishRippleRef: RefObject<HTMLSpanElement | null>;
  shiftDayRef: RefObject<HTMLElement | null>;
  isPublished: boolean;
  onPublishClick: () => void;
};

export function ShiftSection({
  laptopScreenRef,
  screenCursorRef,
  publishBtnRef,
  publishRippleRef,
  shiftDayRef,
  isPublished,
  onPublishClick,
}: ShiftSectionProps) {
  return (
    <section id="shift" className="grain">
      <div className="shift-pin" id="shiftPin">
        <div className="wrap">
          <div className="shift-head">
            <h2>Stop guessing. Start growing.</h2>
            <p className="subtle">
              Watch one publish turn into a 90-day growth story. Scroll to press the
              button.
            </p>
          </div>
          <div className="shift-devices">
            <div className="laptop">
              <div
                ref={laptopScreenRef}
                className={`laptop-screen${isPublished ? " is-published" : ""}`}
                id="laptopScreen"
              >
                <div className="screen-chrome">
                  <span />
                  <span />
                  <span />
                  <em>campaign-draft.txt</em>
                </div>
                <div className="screen-body">
                  <div className="screen-state state-stuck">
                    <strong>Where most brands get stuck</strong>
                    <ul>
                      {SHIFT_STUCK_ITEMS.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="screen-state state-target">
                    <strong>Where we take you in 90 days</strong>
                    <ul>
                      {SHIFT_TARGET_ITEMS.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div
                    ref={screenCursorRef}
                    className="screen-cursor"
                    id="screenCursor"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 2l16 9-7 2-3 7z" />
                    </svg>
                  </div>
                  <button
                    ref={publishBtnRef}
                    className="publish-btn"
                    id="publishBtn"
                    type="button"
                    onClick={onPublishClick}
                  >
                    <span id="publishLabel">
                      {isPublished ? "Published" : "Publish"}
                    </span>
                  </button>
                  <span
                    ref={publishRippleRef}
                    className="publish-ripple"
                    id="publishRipple"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="laptop-base" />
            </div>
            <div className="phone-farm" id="phoneFarm" aria-hidden="true">
              <div className="phone p1">
                <div className="phone-inner">
                  <div className="phone-notch" />
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <div className="notif-body">
                      <strong>+10,875% reach growth</strong>
                      <span>Your latest campaign is scaling</span>
                    </div>
                    <em>now</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" />
                    </svg>
                    <div className="notif-body">
                      <strong>Rabbary</strong>
                      <span>Silver jewellery reel is live</span>
                    </div>
                    <em>2m</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <div className="notif-body">
                      <strong>Vastra Varan</strong>
                      <span>Content calendar approved</span>
                    </div>
                    <em>18m</em>
                  </div>
                  <div className="phone-screen-end">Live</div>
                </div>
              </div>
              <div className="phone p2">
                <div className="phone-inner">
                  <div className="phone-notch" />
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                    <div className="notif-body">
                      <strong>380,957 ad plays</strong>
                      <span>Delivered across campaigns</span>
                    </div>
                    <em>now</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" />
                    </svg>
                    <div className="notif-body">
                      <strong>Zuvius Life Sciences</strong>
                      <span>Brand film published</span>
                    </div>
                    <em>6m</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <div className="notif-body">
                      <strong>ASKKd Kandivali</strong>
                      <span>Food influencer reel scheduled</span>
                    </div>
                    <em>31m</em>
                  </div>
                  <div className="phone-screen-end">Live</div>
                </div>
              </div>
              <div className="phone p3">
                <div className="phone-inner">
                  <div className="phone-notch" />
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <div className="notif-body">
                      <strong>Audience growing</strong>
                      <span>New followers this week</span>
                    </div>
                    <em>now</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <div className="notif-body">
                      <strong>Eurasia Capital Services</strong>
                      <span>New inquiry via WhatsApp</span>
                    </div>
                    <em>4m</em>
                  </div>
                  <div className="notif">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                    <div className="notif-body">
                      <strong>369,142 campaign reach</strong>
                      <span>Insights updating live</span>
                    </div>
                    <em>27m</em>
                  </div>
                  <div className="phone-screen-end">Live</div>
                </div>
              </div>
            </div>
          </div>
          <div className="shift-meter">
            <span className="shift-day">
              <em ref={shiftDayRef} id="shiftDay">
                90
              </em>
              /90 days
            </span>
            <span className="shift-bar">
              <i id="shiftBarFill" />
            </span>
          </div>
          <div className="focus-strip">
            <span className="focus-item" data-reveal="">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
              Strategy
            </span>
            <span className="focus-item" data-reveal="">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19l7-7 3 3-7 7-3-3z" />
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
              </svg>
              Creative
            </span>
            <span className="focus-item" data-reveal="">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
              Performance
            </span>
            <span className="focus-item" data-reveal="">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Visibility
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
