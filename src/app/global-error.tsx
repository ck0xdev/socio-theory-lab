"use client";

import Link from "next/link";
import { useEffect } from "react";
import { WHATSAPP_URL } from "@/data/site-content";
import { getErrorDigest } from "@/lib/errors";

type GlobalErrorProps = {
  error: unknown;
  retry?: () => void;
  reset: () => void;
};

export default function GlobalError({ error, retry, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Application error:", error);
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
    <html lang="en">
      <head>
        <title>Something Went Wrong | Socio Theory Lab</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100svh",
          display: "grid",
          placeItems: "center",
          padding: "1.5rem",
          backgroundColor: "#011232",
          color: "#F5EFE0",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          lineHeight: 1.55,
        }}
      >
        <main
          style={{
            width: "min(560px, 100%)",
            backgroundColor: "#0B1F45",
            border: "1px solid rgba(227, 187, 98, 0.45)",
            borderRadius: "20px",
            padding: "2rem",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.22)",
          }}
        >
          <p
            style={{
              margin: "0 0 0.5rem",
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#E3BB62",
            }}
          >
            Socio Theory Lab
          </p>
          <h1
            style={{
              margin: "0 0 0.75rem",
              fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
              fontWeight: 600,
              color: "#EECF6F",
              lineHeight: 1.15,
            }}
          >
            Something went wrong
          </h1>
          <p style={{ margin: "0 0 1.25rem", color: "#B9C2D6", fontSize: "0.98rem" }}>
            A critical application error occurred. Reload the page or contact our team on
            WhatsApp if the issue persists.
          </p>

          {digest ? (
            <p
              style={{
                margin: "0 0 1.25rem",
                fontSize: "0.82rem",
                color: "#B9C2D6",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              Reference: {digest}
            </p>
          ) : null}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={handleRecover}
              style={{
                padding: "0.78rem 1.4rem",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#E3BB62",
                color: "#081634",
                fontWeight: 600,
                fontSize: "0.92rem",
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
            <Link
              href="/"
              style={{
                padding: "0.78rem 1.4rem",
                borderRadius: "8px",
                border: "1px solid rgba(227, 187, 98, 0.45)",
                color: "#EECF6F",
                fontWeight: 600,
                fontSize: "0.92rem",
                textDecoration: "none",
              }}
            >
              Back to Home
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.78rem 1.4rem",
                borderRadius: "8px",
                border: "1px solid rgba(227, 187, 98, 0.45)",
                color: "#EECF6F",
                fontWeight: 600,
                fontSize: "0.92rem",
                textDecoration: "none",
              }}
            >
              WhatsApp
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
