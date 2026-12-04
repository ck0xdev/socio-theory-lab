# Socio Theory Lab

Brand strategy and digital marketing agency website built with Next.js App Router (`cacheComponents` + `partialPrefetching`), Tailwind CSS, GSAP (`ScrollTrigger`), AnimeJS, and Lenis.

## Structure

- `src/proxy.ts` — Stateless country detection (`?country=`, CDN geo headers) redirecting `/` cleanly to `/in`, `/us`, or `/au`
- `src/app/` — Static routes (`/in`, `/us`, `/au`), redirect entry (`/`), `layout.tsx`, `globals.css`, `not-found.tsx`, `error.tsx`, `global-error.tsx`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`
- `src/components/layout/` — `SiteHeader`, `SiteFooter`
- `src/components/providers/` — `SmoothScroll` (Lenis + GSAP ticker sync)
- `src/components/sections/` — Landing page sections
- `src/components/ui/` — Interactive UI primitives (`BrandLogo`, `CountryRedirect`, `CustomCursor`, `FloatingWhatsapp`, `HeroWebgl`, `Preloader`)
- `src/data/site-content.ts` — Verified copy, client roster, metrics, FAQs, working hours, and onboarding steps
- `src/lib/` — Shared wrappers (`anime.ts`, `countries.ts`, `errors.ts`, `gsap.ts`, `seo.ts`)
- `docs/` — Security audit ledger/reports (`docs/security-audit/`) and Scalability & SEO readiness guide (`docs/SCALABILITY-AND-SEO.md`)
- `SECURITY.md` — Security vulnerability disclosure policy

## Environment

- `NEXT_PUBLIC_SITE_URL` *(optional)* — Production base URL (e.g., `https://sociotheorylab.com`) used for canonical URLs, `hreflang`, `robots.txt`, `sitemap.xml`, and JSON-LD.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```
