import type { Metadata } from "next";
import Link from "next/link";
import { WHATSAPP_URL } from "@/data/site-content";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you requested could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="error-shell grain">
      <div className="wrap not-found-inner">
        <p className="not-found-num" aria-hidden="true">
          404
        </p>
        <h1>Page not found</h1>
        <p className="subtle error-copy">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="actions-row not-found-actions">
          <Link className="cta" href="/">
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
    </main>
  );
}
