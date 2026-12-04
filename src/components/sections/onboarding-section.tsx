"use client";

import type { RefObject } from "react";
import { ONBOARDING_STEPS } from "@/data/site-content";

type OnboardingSectionProps = {
  activeStepIdx: number;
  stageWordRef: RefObject<HTMLDivElement | null>;
  stageTitleRef: RefObject<HTMLHeadingElement | null>;
  stageNarrativeRef: RefObject<HTMLParagraphElement | null>;
  stageOutcomeRef: RefObject<HTMLSpanElement | null>;
  onSelectStep: (idx: number, fromClick: boolean) => void;
};

const WAVE_PATH =
  "M 100 48 C 190 48, 210 102, 300 102 C 390 102, 410 48, 500 48 C 590 48, 610 102, 700 102 C 790 102, 810 48, 900 48 C 990 48, 1010 102, 1100 102 C 1190 102, 1210 48, 1300 48";

function ProcessStepIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          <path d="M14.5 4.5a5 5 0 0 1 5 5" />
          <path d="M14.5 8a1.5 1.5 0 0 1 1.5 1.5" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="3.5" width="19" height="14" rx="2" />
          <path d="M2.5 7.5h19" />
          <path d="M7 14v-3" />
          <path d="M10.5 14v-4.5" />
          <circle cx="15.5" cy="12" r="2.2" />
          <path d="M17.2 13.7L19 15.5" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 2.5H7a2 2 0 0 0-2 2v11.5" />
          <path d="M14 2.5L18.5 7v5.5" />
          <path d="M14 2.5V7h4.5" />
          <path d="M8.5 10.5h6" />
          <path d="M8.5 13.5h3.5" />
          <path d="M3.5 18.5h7l3.5-2.5 5-1.5-4 4.5-6.5 2H3.5z" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M11 17l-1.5 1.5a2.1 2.1 0 0 1-3-3L8 14" />
          <path d="M14 14l1.5 1.5a2.1 2.1 0 0 1-3 3L11 17" />
          <path d="M3 11l4.5-4.5a2 2 0 0 1 2.8 0L12 8.2l1.7-1.7a2 2 0 0 1 2.8 0L21 11" />
          <path d="M3 11l3.5 3.5" />
          <path d="M21 11l-3.5 3.5" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="11" height="16" rx="1.8" />
          <path d="M7.5 4V2.8h4V4" />
          <path d="M7 9.5l1.2 1.2 2.2-2.2" />
          <path d="M7 14.5h4.5" />
          <circle cx="17" cy="14" r="4" />
          <circle cx="17" cy="14" r="1.4" />
          <path d="M17 8.5v2" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.8l1.6 1.8 2.4-.5.6 2.3 2.3.7-.5 2.4 1.8 1.6-1.2 2.1 1.2 2.1-1.8 1.6.5 2.4-2.3.7-.6 2.3-2.4-.5-1.6 1.8-1.6-1.8-2.4.5-.6-2.3-2.3-.7.5-2.4-1.8-1.6 1.2-2.1-1.2-2.1 1.8-1.6-.5-2.4 2.3-.7.6-2.3 2.4.5z" />
          <polyline points="9.2 12.2 11.2 14.2 15 10.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="7" y="3" width="14" height="10" rx="1.8" />
          <polyline points="9.5 9.5 12.5 7 15 8.5 18.5 5.5" />
          <circle cx="8" cy="15.5" r="3.5" />
          <path d="M5.5 18L3 20.5" />
          <circle cx="16.5" cy="17.5" r="3" />
          <path d="M16.5 13.5v1M16.5 20.5v1M12.5 17.5h1M19.5 17.5h1" />
        </svg>
      );
  }
}

export function OnboardingSection({
  activeStepIdx,
  stageWordRef,
  stageTitleRef,
  stageNarrativeRef,
  stageOutcomeRef,
  onSelectStep,
}: OnboardingSectionProps) {
  const currentStage = ONBOARDING_STEPS[activeStepIdx] ?? ONBOARDING_STEPS[0];
  const stageArcOffset = String(1 - (activeStepIdx + 1) / ONBOARDING_STEPS.length);
  const waveProgressOffset = String(
    1 - activeStepIdx / Math.max(1, ONBOARDING_STEPS.length - 1),
  );

  return (
    <section id="onboarding" className="alt grain">
      <div className="onboarding-pin" id="onboardingPin">
        <div className="wrap">
          <div className="section-head">
            <h2>From hello to growth in 7 steps</h2>
            <p className="subtle">
              Scroll through our 7-step workflow from your first conversation to
              compounding growth.
            </p>
            <div className="rule" data-rule="" />
          </div>

          <div className="process-diagram">
            <svg
              className="process-wave"
              viewBox="0 0 1400 152"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="process-wave-track" d={WAVE_PATH} />
              <path
                className="process-wave-fill"
                id="processWaveFill"
                d={WAVE_PATH}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={waveProgressOffset}
              />
            </svg>

            <ol className="process-grid" role="list">
              {ONBOARDING_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isDone = idx < activeStepIdx;
                const isLower = idx % 2 === 1;

                return (
                  <li
                    key={step.num}
                    className={`process-node${isLower ? " is-lower" : ""}${
                      isActive ? " is-active" : ""
                    }${isDone ? " is-done" : ""}`}
                  >
                    <button
                      type="button"
                      className="process-pill-btn"
                      aria-current={isActive ? "step" : undefined}
                      onClick={() => onSelectStep(idx, true)}
                    >
                      <span className="process-pill">
                        <span className="process-badge">
                          <span className="process-icon">
                            <ProcessStepIcon index={idx} />
                          </span>
                        </span>
                        <span className="process-num">{step.num}</span>
                      </span>
                      <span className="process-label">{step.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <aside className="process-detail" id="storyStage" aria-live="polite">
            <div className="process-detail-top">
              <div>
                <div ref={stageWordRef} className="story-stage-kicker" id="stageWord">
                  {currentStage.word}
                </div>
                <h3 ref={stageTitleRef} id="stageTitle">
                  {currentStage.title}
                </h3>
              </div>
              <div className="story-gauge" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <circle className="story-gauge-track" cx="32" cy="32" r="27" />
                  <circle
                    className="story-gauge-arc"
                    id="stageArc"
                    cx="32"
                    cy="32"
                    r="27"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset={stageArcOffset}
                  />
                </svg>
                <span className="story-count" id="stageCount">
                  {currentStage.num}/07
                </span>
              </div>
            </div>

            <p
              ref={stageNarrativeRef}
              className="story-stage-narrative"
              id="stageNarrative"
            >
              {currentStage.narrative}
            </p>

            <div className="story-outcome">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "var(--gold)", flexShrink: 0 }}
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>
                <strong>Outcome:</strong>{" "}
                <span ref={stageOutcomeRef} id="stageOutcome">
                  {currentStage.outcome}
                </span>
              </span>
            </div>

            <div className="story-progress-dots" id="stageDots" aria-label="Jump to step">
              {ONBOARDING_STEPS.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  className={`story-seg${idx < activeStepIdx ? " is-done" : ""}${
                    idx === activeStepIdx ? " is-active" : ""
                  }`}
                  aria-label={`Step ${idx + 1}: ${step.title}`}
                  onClick={() => onSelectStep(idx, true)}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
