"use client";

import type { RefObject } from "react";
import { WHATSAPP_URL } from "@/data/site-content";

type FloatingWhatsappProps = {
  waRef: RefObject<HTMLAnchorElement | null>;
};

export function FloatingWhatsapp({ waRef }: FloatingWhatsappProps) {
  return (
    <a
      ref={waRef}
      className="floating-wa"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M2.4 21.4L4.1 16.01A9.4 9.4 0 1 1 7.99 19.9L2.4 21.4zm2.15-2.15l4.24-.85a7.7 7.7 0 1 0-3.19-3.19l-1.05 4.04z"
        />
        <path d="M16.6 14.05c-.26-.13-1.53-.75-1.77-.84-.24-.09-.41-.13-.59.13-.17.26-.67.84-.82 1.01-.15.17-.3.19-.56.06-.26-.13-1.09-.4-2.08-1.28-.77-.69-1.29-1.54-1.44-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.45-.06-.13-.59-1.42-.81-1.94-.21-.51-.43-.44-.59-.45h-.5c-.17 0-.45.06-.69.33-.24.26-.91.89-.91 2.16s.93 2.51 1.06 2.68c.13.17 1.83 2.79 4.43 3.91.62.27 1.1.43 1.48.55.62.2 1.18.17 1.63.1.5-.07 1.53-.62 1.75-1.23.21-.61.21-1.13.15-1.23-.07-.11-.24-.17-.5-.3z" />
      </svg>
    </a>
  );
}
