"use client";

import { EMAIL_ADDRESS, WHATSAPP_URL } from "@/data/site-content";

export function ContactSection() {
  return (
    <section id="contact" className="alt grain">
      <div className="wrap">
        <div className="contact-panel">
          <div className="section-head">
            <h2>Ready to scale your brand?</h2>
            <p className="subtle">
              Let&apos;s turn your ideas into measurable visibility and commercial growth.
            </p>
          </div>
          <div className="actions-row">
            <a
              className="cta"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <a className="cta cta-secondary" href={`mailto:${EMAIL_ADDRESS}`}>
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
