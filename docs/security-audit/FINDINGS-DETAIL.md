# Confirmed Security & Bug Findings Detail

## `SEC-001` — DOM Selector Crash via Unsanitized URL Fragment (Low — Fixed)
- **File**: [socio-theory-lab-site.tsx](../../src/components/socio-theory-lab-site.tsx#L143-L167)
- **Root Cause**: `releasePage()` passed `window.location.hash` directly to `document.querySelector<HTMLElement>(hash)`. Malformed CSS selectors (e.g. `#123` or `#foo=bar`) threw an uncaught `DOMException`, aborting `releasePage()` and downstream `setPlayHero(true)` / `setIsReadyForScroll(true)` calls in the caller `setTimeout` callbacks.
- **Fix**: Replaced `document.querySelector` with safe `decodeURIComponent(hash.slice(1))` + `document.getElementById(rawId)` wrapped in `try/catch`.

---

## `SEC-002` — Missing HTTP Security Headers & Server Fingerprinting (Low — Fixed)
- **File**: [next.config.ts](../../next.config.ts)
- **Root Cause**: `next.config.ts` omitted `poweredByHeader: false` and HTTP security response headers.
- **Fix**:
  - Disabled `X-Powered-By` (`poweredByHeader: false`).
  - Applied `SECURITY_HEADERS` via `headers()` on `/:path*`:
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: SAMEORIGIN`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
    - `Cross-Origin-Opener-Policy: same-origin-allow-popups`
    - `Strict-Transport-Security: max-age=63072000; includeSubDomains`
    - `Content-Security-Policy: base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'; upgrade-insecure-requests`
- **Verification**: Confirmed live via HTTP header inspection against `next start` during the session verification run.

---

## `SEC-005` — Missing `noreferrer` on Outbound Links (Informational — Fixed)
- **Files**: `site-header.tsx`, `site-footer.tsx`, `hero-section.tsx`, `contact-section.tsx`, `location-section.tsx`, `floating-whatsapp.tsx`
- **Root Cause**: Eight external anchors (`WHATSAPP_URL`, `MAPS_URL`) set `rel="noopener"` without `noreferrer`.
- **Fix**: Updated all 8 external `WHATSAPP_URL` / `MAPS_URL` `target="_blank"` anchors uniformly to `rel="noopener noreferrer"` (matching all 12 external `target="_blank"` anchors across `src/`), and reinforced with `Referrer-Policy: strict-origin-when-cross-origin` in both `next.config.ts` and `layout.tsx` metadata.

---

## Additional Reliability & Security Hygiene Applied
- **404 / Error Scroll Lock Fix**: Removed static `body.is-loading` in [layout.tsx](../../src/app/layout.tsx) in favor of `html:not(.skip-preloader) body:has(.preloader:not(.is-leaving))` in [globals.css](../../src/app/globals.css) so `404` and `error.tsx` pages never become unscrollable.
- **Proxy Query Cleanup**: [proxy.ts](../../src/proxy.ts) constructs redirects against `request.nextUrl.origin`, wraps URL logic in `try/catch`, and strips consumed `?country=` parameters from the redirect URL cleanly.
- **WebGL & Timer Lifecycle**: Added shader compilation checks, program cleanup on link failure in [hero-webgl.tsx](../../src/components/ui/hero-webgl.tsx), `dialog.showModal()` guards, `Intl.DateTimeFormat` `try/catch`, and `enterTimersRef` unmount cleanup in [socio-theory-lab-site.tsx](../../src/components/socio-theory-lab-site.tsx).
