"use client";

import { useEffect } from "react";
import { DEFAULT_COUNTRY, resolveCountryFromTimezone } from "@/lib/countries";

export function CountryRedirect() {
  useEffect(() => {
    try {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const country = resolveCountryFromTimezone(timeZone);
      const target = `/${country}${window.location.search}${window.location.hash}`;
      window.location.replace(target);
    } catch {
      window.location.replace(`/${DEFAULT_COUNTRY}`);
    }
  }, []);

  return (
    <main className="error-shell">
      <noscript>
        <p className="subtle">
          Continue to <a href={`/${DEFAULT_COUNTRY}`}>Socio Theory Lab</a>.
        </p>
      </noscript>
    </main>
  );
}
