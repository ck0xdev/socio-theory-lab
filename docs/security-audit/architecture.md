# System Architecture & Threat Model — Socio Theory Lab

## 1. Tech Stack & Runtime
- **Framework**: Next.js `16.5.0` App Router (`Turbopack`, `cacheComponents: true`, `partialPrefetching: true`)
- **UI & Motion**: React `19.3.1`, Tailwind CSS `4.3.5`, GSAP `3.15.1` (`ScrollTrigger`), AnimeJS `5.0.0`, Lenis `1.3.30`
- **External Integrations**: Outbound static links only (WhatsApp `wa.me`, Google Maps, `mailto:sociotheorylab02@gmail.com`, portfolio link)

## 2. Entry Points & Routing
- `/` (`src/proxy.ts` -> `src/app/page.tsx`): Inspects `?country=` query param and CDN geo headers (`x-vercel-ip-country`, `cf-ipcountry`, `cloudfront-viewer-country`, `x-country-code`), redirecting to `/in`, `/us`, or `/au`; falls back to client-side `Intl.DateTimeFormat` timezone resolution (`CountryRedirect`).
- `/in`, `/us`, `/au`: Statically prerendered landing pages sharing `SocioTheoryLabSite`.
- `/_not-found` (`src/app/not-found.tsx`), `error.tsx`, `global-error.tsx`: Error and missing-route boundaries.

## 3. Trust Boundaries & Data Classification
- **Lower-Trust Inputs**: Query parameters (`?country=`, arbitrary query strings preserved on `/` redirects), `window.location.hash` on client navigation, CDN geo request headers (`x-country-code`, etc.).
- **Sensitive Sinks / Assets**: DOM navigation (`window.location.replace`, DOM anchor selection), inline `<script>` in `layout.tsx`, third-party outbound redirects (`target="_blank"`), HTTP response headers (`next.config.ts`).
- **Stored PII / Auth State**: None. Zero databases, zero server API routes, zero user accounts, zero payment or lead-capture forms writing to server storage. Static business contact info is intentionally public.
