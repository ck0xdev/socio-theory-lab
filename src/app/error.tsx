"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { WHATSAPP_URL } from "@/data/site-content";
import { getErrorDigest } from "@/lib/errors";

type ErrorPageProps = {
  error: unknown;
  retry?: () => void;
  reset: () => void;
};

export default function ErrorPage({ error, retry, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  const digest = getErrorDigest(error);
  const handleRecover = () => {
    if (retry) {
      retry();
      return;
    }
    reset();
  };

  return (
    <main className="error-shell grain">
      <div className="wrap">
        <div className="error-card">
          <div className="error-brand">
            <span className="brand-logo-wrap">
              <Image
                src="/assets/logo.png"
                alt="Socio Theory Lab logo"
                width={42}
                height={42}
              />
            </span>
            <span className="brand-name">Socio Theory Lab</span>
          </div>

          <p className="error-code">Error</p>
          <h1>Something went wrong</h1>
          <p className="subtle error-copy">
            An unexpected error interrupted this page. Try reloading the section or
            return to the home page.
          </p>

          {digest ? (
            <p className="error-digest" role="status">
              Reference: {digest}
            </p>
          ) : null}

          <div className="actions-row error-actions">
            <button className="cta" type="button" onClick={handleRecover}>
              Try Again
            </button>
            <Link className="cta cta-secondary" href="/">
              Back to Home
            </Link>
            <a
              className="cta cta-secondary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
