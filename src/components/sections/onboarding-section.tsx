"use client";

import Image from "next/image";

export function OnboardingSection() {
  return (
    <section id="onboarding" className="alt grain">
      <div className="wrap">
        <div className="section-head">
          <h2>From hello to growth in 7 steps</h2>
          <p className="subtle">
            Our 7-step workflow from your first conversation to compounding growth.
          </p>
          <div className="rule" data-rule="" />
        </div>

        <div className="process-diagram-frame" data-reveal="">
          <Image
            src="/assets/diagram.png"
            alt="Socio Theory Lab 7-step growth workflow: Discovery Call, Account Review and Market Research, Proposal Submission, Proposal Acceptance, Action Plan Development, Execution, and Analysis and Strategy Refining"
            width={1703}
            height={651}
            sizes="(max-width: 767px) 100vw, (max-width: 1280px) 92vw, 1040px"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
