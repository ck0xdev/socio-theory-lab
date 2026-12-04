"use client";

import { FAQS } from "@/data/site-content";

export function FaqsSection() {
  return (
    <section id="faqs" className="alt grain faq">
      <div className="wrap">
        <div className="section-head">
          <h2>Frequently asked questions</h2>
          <p className="subtle">
            Clear answers on budgets, paid media, and how we collaborate with your team.
          </p>
          <div className="rule" data-rule="" />
        </div>
        <div className="grid">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              name="faq"
              open={"defaultOpen" in faq ? faq.defaultOpen : undefined}
              data-reveal=""
            >
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
