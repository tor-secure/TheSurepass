# Reports — TheSurePass

## Available artifacts

- `baseline/crawl_2026-12-15.csv` — pre-fix crawl of `https://thesurepass.com` (15 Dec 2026), covering status codes, content types, titles, canonicals, metadata and key URLs.
- `baseline/lighthouse-live-home-mobile.report.{html,json}` — Lighthouse 13.9.0 mobile run against the **old live production homepage** on 17 Dec 2026 (before deployment of the branch).
- `baseline/lighthouse-live-home-desktop.report.{html,json}` — Lighthouse 13.9.0 desktop run against the **old live production homepage** on 17 Dec 2026.
- `final/lighthouse-local-home-mobile.report.{html,json}` — Lighthouse 13.9.0 mobile run against the **local fixed branch** served at `http://127.0.0.1:8099/` on 17 Dec 2026.
- `final/lighthouse-local-home-desktop.report.{html,json}` — Lighthouse 13.9.0 desktop run against the **local fixed branch** on 17 Dec 2026.
- `final/lighthouse-local-privacy-mobile.report.{html,json}` — Lighthouse 13.9.0 mobile run against the local fixed `/privacy-policy` page on 17 Dec 2026.

## Lighthouse summary (17 Dec 2026)

| Run | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Live production homepage — mobile (baseline) | 81 | 87 | 69 | 85 | 3.0 s | 0.004 | 220 ms |
| Live production homepage — desktop (baseline) | 89 | 87 | 69 | 85 | 1.5 s | 0 | 10 ms |
| Local fixed branch — mobile | 77 | 100 | 100 | 100 | 3.6 s | 0 | 260 ms |
| Local fixed branch — desktop | 97 | 100 | 100 | 100 | 1.0 s | 0.013 | 30 ms |
| Local fixed branch — `/privacy-policy` mobile | 84 | 100 | 100 | 100 | 3.5 s | 0 | 0 ms |

Notes:
- Lab data only; no CrUX field data / INP was available.
- The local fixed-branch run was served by a simple local static server without production Brotli compression or CDN caching, so the mobile performance number is not directly comparable to the Cloudflare-served baseline. Re-run against production after deployment for the real final comparison.
- Mobile performance remains limited by render-blocking duplicate CSS/JS libraries (Bootstrap/jQuery/icon duplicates), which were intentionally retained per the client instruction "keep libraries, fix SEO only".
- Follow-up local Lighthouse spot checks on the new `/about/`, `/services/` and `/contact/` pages (17 Dec 2026, not saved as report artifacts) each scored 100 for accessibility, best practices and SEO; the footer image aspect-ratio issue they surfaced was fixed.

**Redaction:** Lighthouse reports capture every network URL requested by the tested page. Google Maps API key query parameters in these reports were replaced with `REDACTED_GOOGLE_MAPS_API_KEY`. Never commit raw Lighthouse reports (or other browser/network exports) without scanning them for keys, tokens, cookies or other secrets first.

## Still to capture (external access/tools or production deployment required)

- **Post-deployment final Lighthouse/PSI runs** against `https://thesurepass.com/` and `https://thesurepass.com/privacy-policy` at mobile and desktop; save under `reports/final/` and compare with baseline.
- **Core Web Vitals field data (CrUX) and INP** — requires PSI/CrUX access; the PSI API returned HTTP 429 on 15 Dec 2026.
- **SEO export** — WebSec or approved equivalent report for `https://thesurepass.com` saved as PDF with URL, timestamp, score and tool limits.
- **Post-deployment crawl** — re-run the crawl matrix against production after `Thabsheera-dev` is deployed and save the export here.

See `keyword-validation-worksheet.md` for the remaining keyword validation columns.
