# Scalability & Google Search Essentials (SEO) Readiness

## 1. Concurrency & 10,000-User Capacity Analysis

### Measured Single-Instance Production Baseline (`next start` on Windows)
- **`GET /in` (Static Prerendered HTML)**: `2,000` requests @ `250` concurrent connections -> `2,000` succeeded (`0` failed), **`775 RPS`**, `p50: 276.59 ms`, `p95: 427.55 ms`, `p99: 439.74 ms` (cold startup run measured `233 RPS`).
- **`GET /` (Edge Proxy Redirect via `x-vercel-ip-country: US`)**: `500` requests @ `150` concurrent connections -> `500` succeeded (`0` failed), **`1,114 RPS`**, `p50: 120.09 ms`, `p95: 133.99 ms`, `p99: 146.81 ms`.

### Architecture for 10,000 Concurrent Visitors
- **Zero Origin Bottlenecks**: There is no database, no session store, and no stateful API endpoint. `/in`, `/us`, `/au`, `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, and `/_not-found` all compile as static `○ (Static)` build outputs.
- **Asset & Image Edge Offloading**: `next.config.ts` enables `formats: ["image/avif", "image/webp"]` and `minimumCacheTTL: 31536000` (1 year) so `logo.png` (~893 KB source) and founder portraits are cached aggressively in modern compressed formats.
- **Deployment Requirement for 10k Concurrent Traffic**: Because a single bare Node process handles ~775 RPS (far below 10,000 simultaneous uncached origin requests), deploy on **Vercel** or behind **Cloudflare CDN** (or horizontally scaled cluster + edge/Nginx microcaching) so concurrent visitors are served directly from global CDN edge caches.

---

## 2. Google Search Essentials & Multi-Regional SEO Setup

### Implemented Controls
- **Regional Indexability & Redirect Separation**:
  - `/` sets `robots: { index: false, follow: true }` with canonical `/in`, keeping the redirect hop out of search results while passing link equity.
  - `/in`, `/us`, `/au` carry full self-referencing `canonical` URLs and bidirectional `hreflang` annotations (`en-IN`, `en-US`, `en-AU`, `x-default`).
  - `404` (`/not-found`) returns HTTP `404` with `noindex, nofollow`.
- **Crawl & Discovery Endpoints**:
  - `/robots.txt` (`src/app/robots.ts`): permits crawling while disallowing `/_next/` and `/api/`, linking `sitemap.xml`.
  - `/sitemap.xml` (`src/app/sitemap.ts`): statically cached (`use cache`, `cacheLife('max')`) with localized `<xhtml:link rel="alternate" hreflang="..." />` entries.
  - `/opengraph-image` (`src/app/opengraph-image.tsx`): statically cached 1200×630 branded PNG for social and messaging previews.
  - `/manifest.webmanifest` (`src/app/manifest.ts`): web manifest metadata.
- **Structured Data (`application/ld+json`)**:
  - `src/app/layout.tsx` + `src/lib/seo.ts` emit Schema.org `WebSite` and `ProfessionalService` JSON-LD built strictly from verified public facts in `src/data/site-content.ts` (service areas, IST opening hours, co-founders, contact URLs) with `<` escaped as `\u003c`.
- **Googlebot Directives**:
  - Enables `"max-image-preview": "large"`, `"max-snippet": -1`, `"max-video-preview": -1`.

### Post-Deploy SEO Checklist
1. Confirm HTTPS is active on `https://sociotheorylab.com` and configure `www.sociotheorylab.com` -> `https://sociotheorylab.com` redirect in your hosting/DNS settings (canonicals, `hreflang`, `robots.txt`, `sitemap.xml`, and JSON-LD already default to `https://sociotheorylab.com`).
2. Verify `https://sociotheorylab.com/robots.txt`, `https://sociotheorylab.com/sitemap.xml`, and `https://sociotheorylab.com/opengraph-image` return HTTP `200`.
3. Submit `https://sociotheorylab.com/sitemap.xml` in **Google Search Console** and test `https://sociotheorylab.com/in` using the **URL Inspection** and **Rich Results Test** tools.
4. *(Optional Legal Pages)*: Add `/privacy` and `/terms` routes once business legal entity details are confirmed.
