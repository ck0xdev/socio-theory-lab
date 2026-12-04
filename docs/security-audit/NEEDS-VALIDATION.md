# Needs Validation — Infrastructure & Runtime Boundaries

Items below depend on your live hosting / CDN configuration outside the local repository source:

1. **CDN Edge Caching for 10k+ Concurrent Visitors**:
   - Local single-process `next start` benchmarking measured `775 RPS` (`p50: 276.59 ms`, `p95: 427.55 ms`, `p99: 439.74 ms`) on `/in` @ 250 concurrent connections and `1,114 RPS` (`p50: 120.09 ms`) on `/` proxy redirects @ 150 concurrent connections with `0` failed requests.
   - To absorb **10,000+ simultaneous visitors**, deploy behind **Vercel Edge Network** or **Cloudflare Proxy CDN** so statically prerendered HTML (`/in`, `/us`, `/au`), `/_next/static/*`, `/opengraph-image`, and optimized `/_next/image` assets (including `public/assets/logo.png`) are served from edge POPs rather than origin Node CPU.
2. **Upstream Proxy Header Scrubbing (`Host` / Geo Headers)**:
   - `src/proxy.ts` reads `x-vercel-ip-country`, `cf-ipcountry`, `cloudfront-viewer-country`, and `x-country-code`, and builds redirect URLs from `request.nextUrl.origin`.
   - Ensure your CDN/reverse proxy overwrites geo headers from the edge (never forwarding client-spoofed values verbatim) and enforces trusted `Host` / `X-Forwarded-Host` validation (automatic on Vercel / Cloudflare; verify Nginx/ALB rules if self-hosted).
3. **Production Canonical Domain (`https://sociotheorylab.com`)**:
   - `https://sociotheorylab.com` is configured as the canonical origin across `sitemap.xml`, `robots.txt`, canonical links, `hreflang`, and JSON-LD (with `NEXT_PUBLIC_SITE_URL` available as an optional staging override). Configure `www.sociotheorylab.com` -> `https://sociotheorylab.com` permanent 308/301 redirect in your DNS/hosting dashboard.
4. **Unused Local Reference Artifacts**:
   - `src/templates/socio-theory-lab-new.html` (static legacy prototype, unserved at runtime) and `public/assets/logo.jpeg` remain untracked backup files; remove manually whenever no longer needed.
