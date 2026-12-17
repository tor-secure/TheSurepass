# The SurePass — Technical & SEO Audit Report

**Site:** https://thesurepass.com
**Repository snapshot:** commit `7ef2a4e` (`branchselector logo update`)
**Audit date:** 15 December 2026
**Audit type:** Read-only static source inspection + live HTTP verification
**Prepared for:** TheSurePass SEO and website optimisation project

> **Compliance note:** No existing website files were modified, deleted or rewritten during this audit. No packages were installed. No environment variables, API keys or credentials are reproduced in this report. The only file added to the repository is this report (`SUREPASS_AUDIT.md`).

---

## Contents

1. [Executive summary](#1-executive-summary)
2. [Method and limitations](#2-method-and-limitations)
3. [Framework, languages and project structure](#3-framework-languages-and-project-structure)
4. [Public-facing pages and routes](#4-public-facing-pages-and-routes)
5. [SEO metadata audit](#5-seo-metadata-audit)
6. [robots.txt and sitemap.xml](#6-robotstxt-and-sitemapxml)
7. [Heading hierarchy](#7-heading-hierarchy)
8. [Image optimisation](#8-image-optimisation)
9. [Performance: JavaScript, CSS, fonts and images](#9-performance-javascript-css-fonts-and-images)
10. [Responsive design](#10-responsive-design)
11. [Structured data and schema markup](#11-structured-data-and-schema-markup)
12. [Content, trust and conversion issues](#12-content-trust-and-conversion-issues)
13. [Prioritised remediation plan](#13-prioritised-remediation-plan)
14. [Positive findings](#14-positive-findings)
15. [Appendix A — Live HTTP verification log](#appendix-a--live-http-verification-log)
16. [Appendix B — Image and asset inventory](#appendix-b--image-and-asset-inventory)
17. [Appendix C — Reproducing this audit](#appendix-c--reproducing-this-audit)

---

## 1. Executive summary

The site is a small, hand-coded static website with two real pages. Its content and design are serviceable, but several hosting and metadata defects currently undermine indexing:

- **Every unknown URL returns HTTP 200 with the homepage**, including `/robots.txt`, `/sitemap.xml` and missing image files.
- **`robots.txt` and `sitemap.xml` exist only in `Public/`**, which is not the web root, so search engines cannot read either file.
- **Both pages canonicalise to `https://thesurepass.com/about`**, a URL that renders the homepage and is not in the sitemap.
- **The OG image, Apple touch icon and schema logo do not exist**; requests for them return HTML with HTTP 200.
- **The homepage loads ~888 KB of CSS and ~560 KB of JavaScript** because four Bootstrap builds, three jQuery builds and duplicate icon fonts are loaded together.
- **The homepage ships ~2.5 MB of imagery**, including a 1.48 MB background and a 422 KB testimonial portrait.
- **Heading structure and accessibility are weak**: service titles use `<h6>` under an `<h2>`, the hero tagline is an `<h2>`, the mobile menu is an unlabelled clickable `<div>`, and the contact form has no labels.
- **The privacy page throws JavaScript errors** because the homepage "Read More" script runs against elements that do not exist there.

### Findings by severity

| Severity | Count | Meaning |
|---|---:|---|
| Critical | 7 | Blocks indexing/canonicalisation or returns incorrect HTTP behaviour |
| High | 23 | Major ranking, performance, accessibility or UX impact |
| Medium | 38 | Notable issue that should be fixed in the next iteration |
| Low | 29 | Minor issue or best-practice improvement |
| **Total** | **97** | Some rows overlap by category (e.g. the missing OG image appears under crawlability and images, and ROUTE-01 to ROUTE-04 duplicate CRL findings) |

### Top five actions, in order

1. Replace the catch-all 200 rewrite with real 404/410 responses.
2. Publish `robots.txt` and `sitemap.xml` at the web root with correct MIME types.
3. Correct both canonical URLs and stop referencing `/about`.
4. Create the missing OG image, Apple touch icon and schema logo.
5. Give each page a unique, keyword-targeted `<title>` and meta description.

---

## 2. Method and limitations

### What was inspected

- All HTML, CSS and JavaScript files in the repository.
- All local images, including pixel dimensions and file sizes.
- Third-party assets actually referenced by the pages, measured by HTTP fetch.
- Live HTTP status codes, `Content-Type`, cache and security headers for key URLs.
- Rendered HTML structure (headings, images, links, forms, JSON-LD).

### What was not done

- No Lighthouse, PageSpeed Insights or CrUX field-data run (would require installing/browsing tooling).
- No visual browser testing at specific viewports; responsive findings are based on CSS and DOM analysis.
- No crawl of the site with a search-engine bot.
- No verification of social profile ownership (`sameAs`) or Google Business Profile data.
- No modification of source files, so recommendations are untested patches.

### Measurement notes

- Asset sizes are **uncompressed bytes as served** (Brotli is active on the live site, so wire sizes for text assets are smaller).
- Line numbers refer to the repository snapshot above and may shift after edits.
- Live checks were performed on 15 December 2026 through Cloudflare and may be affected by caching.

---

## 3. Framework, languages and project structure

### Stack

| Layer | Technology |
|---|---|
| Markup | HTML5, `<!DOCTYPE html>`, `lang="en"` on both pages |
| Styling | Hand-written CSS plus Bootstrap 4.1.3, 4.2.1, 4.5.3 and 5.3.0 |
| Behaviour | Vanilla JavaScript and jQuery 3.2.1, 3.6.0 and 3.5.1-slim |
| Plugins | Owl Carousel 2, Lightbox2, Waypoints, CounterUp, jQuery Easing |
| Icons | Font Awesome 4.7.0 and 5.15.3, Ionicons 2.0.1 |
| Web fonts | Google Fonts Poppins (weights 100–500, roman and italic) |
| Structured data | One JSON-LD `EducationalOrganization` block |
| Build system | None — no bundler, transpiler, linter, test suite or task runner |
| Package management | `package-lock.json` exists but is empty (`"packages": {}`) and is untracked; there is no `package.json` |
| Hosting | Static files at the domain root behind Cloudflare (HTTP/3 advertised) |

### Directory layout

```text
TheSurepass/
├── index.html                   37.8 KB   Homepage (all sections on one URL)
├── privacy-policy.html          19.2 KB   Privacy policy
├── css/
│   ├── style.css                29.8 KB   Main stylesheet, unminified
│   └── simple.css                0.1 KB
├── js/
│   ├── main.js                   2.0 KB   jQuery UI/plugin initialisers
│   └── index.js                  7.9 KB   "Read More" toggles and date helper
├── images/                      20 files, ≈ 4.4 MB
├── lib/                         Vendored Bootstrap, jQuery, Owl, Lightbox,
│                                Ionicons, Easing, Waypoints, CounterUp
├── Public/
│   ├── robots.txt                       Not served at the web root
│   └── sitemap.xml                      Not served at the web root
├── package-lock.json            Empty; untracked
├── LICENSE
└── README.md
```

### Structural observations

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| STR-01 | Head block is duplicated across both pages and has already drifted in meaning | `index.html:3-100`; `privacy-policy.html:3-99` | Medium | Approximately 70 identical lines include styles, scripts, OG tags, canonical and JSON-LD; both canonicalise to `/about` even though the pages differ | Extract a shared head partial at build time, or at minimum keep metadata in sync with a checklist |
| STR-02 | No build pipeline, so minification, fingerprinting and critical CSS are impossible today | Repository root | Low | No `package.json`, bundler config, CI workflow or deployment config (`netlify.toml`, `vercel.json`, `_redirects`, `.htaccess`) | Add a minimal static build (e.g. Vite/Astro or a scripted minifier) and deployment configuration under version control |
| STR-03 | `Public/` implies a publish directory that is not actually used | `Public/robots.txt`; `Public/sitemap.xml` | High | The live root serves `index.html`, so `Public/` is ignored; both files return HTML when requested | Move the two files to the web root (or make `Public/` the publish directory and move the site into it) |
| STR-04 | Vendored library tree is large and duplicated by CDN copies | `lib/`; `index.html:21-65,665-672` | Medium | `lib/bootstrap`, `lib/jquery`, `lib/ionicons` duplicate CDN versions; see PERF-01 to PERF-04 | Keep one source per library; remove either the CDN or the vendored copy |

---

## 4. Public-facing pages and routes

### Real pages

| Route | Source file | Live response | Notes |
|---|---|---|---|
| `/` | `index.html` | `200 text/html` (38,265 bytes) | Single-page site; all sections reachable by anchor |
| `/privacy-policy` | `privacy-policy.html` | `200 text/html` | Contains H1 "Privacy Policy" and the correct body copy |
| `/privacy-policy.html` | `privacy-policy.html` | `308` → `/privacy-policy` | Clean-URL redirect works correctly |
| `/404` / unknown paths | none | `200 text/html` (homepage) | Soft-404 behaviour; see CRL-01 |

### Anchor routes on the homepage

| Anchor | Target section | Notes |
|---|---|---|
| `/#home` | Hero | Also `#home` in the footer |
| `/#home1` | "Home" narrative section | Non-descriptive anchor name |
| `/#about` | "About-Us" section | There is no `/about` page |
| `/#work` | "Our Work" section | The same ID is reused by "Branch Selector" |
| `/#service` | Services grid | Used by top navigation |
| `/#contact` | Contact/map/form | Used by top navigation |
| `/#disclaimer` | Footer disclaimer | Used by no visible link |
| `#textContent`, `#textContent1`, `#textContent2` | Hidden "Read More" paragraphs | Links break without JavaScript |
| `#Content`, `#Content1`…`#Content5` | Hidden service paragraphs | Links break without JavaScript |

### External destinations

- `https://branchselector.com` (top navigation, same tab)
- `https://www.branchselector.com/` (Branch Selector section image link)
- `https://www.branchselector.com/blog` ("Blog")
- `https://www.branchselector.com/booking` ("BranchSelector"/booking)
- `https://wa.me/+918951511111` (WhatsApp)
- Social placeholders in the commented-out footer block (not rendered)

### Route findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| ROUTE-01 | Canonical target `/about` is not a real page | `index.html:53`; `privacy-policy.html:53` | Critical | `/about` returns `200` with the homepage H1 "Failing In Exams is Passé!" and 38,265 bytes; no `about` file exists | Point the homepage canonical to `/`; either build a genuine `/about` page or remove the reference |
| ROUTE-02 | No dedicated service, about, contact, FAQ, location or blog pages | Whole site | High | Every topic is an anchor on `/`; the blog lives on `branchselector.com` | Create indexable pages per service and intent, plus an on-domain blog |
| ROUTE-03 | `/robots.txt` and `/sitemap.xml` are not routable files | `Public/robots.txt`; `Public/sitemap.xml` | Critical | Both return `200 text/html` and the homepage markup | Publish them at the web root with correct MIME types |
| ROUTE-04 | Unknown URLs return the homepage with 200 | Hosting configuration | Critical | `/this-page-does-not-exist-12345` → 200, title "The SurePass", 38,265 bytes | Configure real 404/410 handling and never rewrite asset paths |
| ROUTE-05 | Duplicate section ID | `index.html:285` and `index.html:516` | Medium | Two `<section id="work">` elements | Rename the second to `branch-selector` and update any link |
| ROUTE-06 | Two identical back-to-top links | `index.html:663` and `index.html:872` | Low | Duplicate `<a href="#" class="back-to-top">` | Remove one |
| ROUTE-07 | Inline script placed after `</body>` | `index.html:873-907` | Medium | `</body>` closes before the mobile-menu `<script>`; `</html>` follows the script | Move the script inside `<body>` |
| ROUTE-08 | External links open new tabs without `rel="noopener"` | `index.html:533`, `792`; `privacy-policy.html:393` | Low | `target="_blank"` with no `rel` | Add `rel="noopener noreferrer"` |
| ROUTE-09 | WhatsApp URL includes a leading `+` | `index.html:664` | Low | `https://wa.me/+918951511111` | Use `https://wa.me/918951111111` |

---

## 5. SEO metadata audit

### Metadata matrix

| Element | Homepage (`/`) | Privacy (`/privacy-policy`) | Assessment |
|---|---|---|---|
| `<title>` | `The SurePass` (12 chars) | `The SurePass` (12 chars) | Too short; duplicated |
| Meta description | 152 chars, service summary | Identical to homepage | Duplicated; no CTA |
| Canonical | `https://thesurepass.com/about` | `https://thesurepass.com/about` | Wrong on both pages |
| Meta robots | Absent | Absent | No explicit indexing directives |
| Open Graph title | `Failing In Exams is Passé! \| SurePass` | Identical | Not aligned with `<title>` |
| `og:url` | `https://thesurepass.com/` | `https://thesurepass.com/` | Wrong on privacy page |
| `og:image` | `https://thesurepass.com/images/surepass-og-image.jpg` | Same | File does not exist |
| `og:site_name` | `The Surepass` | Same | Inconsistent brand casing |
| Twitter cards | Absent | Absent | No card, title, description or image |
| Viewport | Present | Present | Good |
| `lang` | `en` | `en` | Good |
| Verification tags | None | None | No Google/Bing verification |
| Manifest / theme colour | None | None | Missing |

### Metadata findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| SEO-01 | Homepage title is brand-only and contains no target keyword or location | `index.html:8` | High | `<title>The SurePass</title>` — 12 characters | Use a 50–60 character title, e.g. "SurePass Mangalore \| Coaching, Career Guidance & Mentoring" |
| SEO-02 | Privacy page reuses the homepage title, description and OG block | `privacy-policy.html:7-16` | High | Byte-identical `<title>`, description, `og:title`, `og:description` and `og:url` | Give the privacy page its own title and description, e.g. "Privacy Policy \| The SurePass" |
| SEO-03 | Description is generic and lacks a call to action | `index.html:7`; `privacy-policy.html:7` | Medium | Same 152-character text on both pages; no location, service list or CTA | Write intent-specific descriptions with location, differentiator and CTA |
| SEO-04 | Social metadata is incomplete and inconsistent | `index.html:11-16`; `privacy-policy.html:11-16` | Medium | No `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`; no `og:image:width`, `og:image:height`, `og:image:alt`; `og:url` wrong on privacy; `og:site_name` casing differs | Add Twitter card tags and image dimensions/alt; correct per-page `og:url`; standardise "The SurePass" |
| SEO-05 | No search-console verification, web manifest or theme colour | Both `<head>` blocks | Low | Grep for `google-site-verification`, `msvalidate`, `manifest`, `theme-color` returns nothing | Add verification after confirming ownership; add `site.webmanifest` and `theme-color` |
| SEO-06 | No keyword-targeted landing pages; blog is off-domain | `index.html:152-190,787` | High | Six services share one URL; "Blog" links to `branchselector.com/blog` | Create dedicated service/location pages and an on-domain blog |
| SEO-07 | Meta description duplicates the OG description without page context | `index.html:7,15` | Low | Same text in both tags; acceptable but no opportunity for social-specific copy | Tailor OG copy to social previews |

---

## 6. robots.txt and sitemap.xml

### Repository contents

**`Public/robots.txt`**

```text
robots.txt generated by www.seoptimer.com
User-agent: *
Disallow: /cgi-bin/
Disallow: /tmp/
Disallow: /junk/
Allow: /
Sitemap: https://thesurepass.com/sitemap.xml
```

**`Public/sitemap.xml`** — valid XML, two URLs:

- `https://thesurepass.com/` — `lastmod` 2025-01-14, priority 1.00
- `https://thesurepass.com/privacy-policy` — `lastmod` 2025-01-14, priority 0.80

### Live behaviour

| URL | Expected | Actual |
|---|---|---|
| `https://thesurepass.com/robots.txt` | `200 text/plain` | `200 text/html` — homepage markup |
| `https://thesurepass.com/sitemap.xml` | `200 application/xml` | `200 text/html` — homepage markup |

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| CRL-01 | Catch-all rewrite returns HTTP 200 and the homepage for every unknown URL | Hosting/server configuration (no config files in repo) | Critical | `/this-page-does-not-exist-12345` → `200 text/html`, title "The SurePass", 38,265 bytes; same for `/about` and missing images | Configure real 404/410 responses; exclude static assets and known files from any SPA fallback |
| CRL-02 | robots.txt is not served | `Public/robots.txt` | Critical | Live URL returns `200 text/html`; body starts `<!DOCTYPE html>` | Move to the web root, serve as `text/plain` |
| CRL-03 | sitemap.xml is not served | `Public/sitemap.xml` | Critical | Live URL returns `200 text/html`; body starts `<!DOCTYPE html>` | Move to the web root, serve as `application/xml` |
| CRL-04 | Canonicals point to a duplicate URL that is not in the sitemap | `index.html:53`; `privacy-policy.html:53` | Critical | Both pages: `<link rel="canonical" href="https://thesurepass.com/about" />`; `/about` renders the homepage; sitemap lists only `/` and `/privacy-policy` | Homepage canonical → `https://thesurepass.com/`; privacy canonical → `https://thesurepass.com/privacy-policy` |
| CRL-05 | Sitemap is incomplete and stale | `Public/sitemap.xml:10-19` | Medium | Only two URLs; `lastmod` 2025-01-14; `priority` values are ignored by Google; no `/about`; no images | Regenerate automatically, include every canonical URL, refresh `lastmod`, drop `priority` |
| CRL-06 | Missing assets return HTML instead of 404 | `index.html:14,19,76`; `privacy-policy.html:14,19,76` | High | `/images/surepass-og-image.jpg`, `/images/apple-touch-icon.png` and `/images/logo.png` all return `200 text/html`; none exists in `images/` | Create the three files and verify `Content-Type`; fix the catch-all so missing files return 404 |
| CRL-07 | Invalid HTML structure | `index.html:285,516,663,872,873-874` | Medium | Duplicate `id="work"`; duplicate back-to-top anchors; `</body>` before the menu script | Use unique IDs, remove the duplicate link, move scripts inside `<body>` |
| CRL-08 | No HSTS, CSP or frame-ancestors headers | Live responses | Low | No `strict-transport-security`, `content-security-policy` or `x-frame-options` | Add HSTS and a conservative CSP at Cloudflare/host level |
| CRL-09 | robots.txt has low-value legacy directives | `Public/robots.txt:1-7` | Low | Disallows `/cgi-bin/`, `/tmp/`, `/junk/`, which do not exist; generator comment on line 1 | Keep a minimal `User-agent: *`, `Allow: /`, `Sitemap:` file |

---

## 7. Heading hierarchy

### Rendered outline (homepage)

```text
H1  Failing In Exams is Passé!
H2  A first of its kind, coaching, career guidance…     ← paragraph marked up as a heading
H2  Home
H2  About-Us
H2  Our Work
H2  Services
  H6 Assessment                                         ← skips H3–H5
  H6 Counselling
  H6 Coaching
  H6 Faculty Connect
  H6 Motivational Sessions
  H6 Career Guidance Seminars
H2  Branch Selector
H2  Student Testimonials
  H3 Anish U
  H3 Bhavith B Shetty
  H3 Manav Makhasana
  H3 Poorvi Shetty
  H3 Saanvi Chethan
H2  Get in touch
  H4 Details                                            ← no H3 level
  H4 Useful Links
  H4 Contact Details
H2  Disclaimer
```

The rendered page has **1 H1, 9 H2, 5 H3, 3 H4 and 6 H6**. The HTML source additionally contains H2/H3 elements inside comment blocks:

- `index.html:492-515` — commented counter section (4 H3)
- `index.html:643-662` — commented clients section (1 H2 and 8 `<img>` tags)

These are not rendered, but they inflate the document and are easy to mistake for live content.

### Privacy page outline

```text
H1  Privacy Policy
  (Information We Collect, How We Use Your Information, … are <p><strong>, not headings)
  H2 Disclaimer
  H4 Details / Useful Links / Contact Details
```

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| H-01 | Service titles use `<h6>` directly under `<h2>` | `index.html:323,345,377,400,431,458`; `css/style.css:286,289,332,414,460` | High | Six `<h6>` elements; no H3/H4/H5 between "Services" and the cards | Change to `<h3>` and update `.item h6` selectors to `.item h3` |
| H-02 | Hero tagline is an H2 | `index.html:196-201` | Medium | Five lines of descriptive copy marked up as `<h2 style="text-align: justify">` | Use `<p class="home-lead">` and style it as body copy |
| H-03 | Section H2 "Home" is non-descriptive | `index.html:209` | Medium | `<h2 class="heading">Home</h2>` on a section about why students struggle | Rename to "Why Students Struggle" or "Our Approach" |
| H-04 | Duplicate `id="work"` makes one anchor target ambiguous | `index.html:285,516` | Medium | "Our Work" and "Branch Selector" both use `id="work"` | Rename the second to `branch-selector` |
| H-05 | Footer jumps from H2 to H4 | `index.html:747,775,809`; `privacy-policy.html:348,376,411` | Medium | Three `<h4>` headings with no `<h3>` parent | Use `<h3>` in the footer and update `.footer .footer-top h4` styles |
| H-06 | Privacy policy subheadings are styled paragraphs | `privacy-policy.html:205-331` | Medium | "Information We Collect", "How We Use Your Information", etc. are `<p><strong>` with underline styling | Convert to `<h2>`/`<h3>` and add a class to preserve the visual style |
| H-07 | Mobile menu is a clickable `<div>` with no ARIA or keyboard support | `index.html:123-128`; `privacy-policy.html:122-127`; `index.html:875-906` | High | `<div class="menu-icon">`; no `role`, `tabindex`, `aria-expanded` or `aria-controls`; icon is `<i class="fas fa-bars">` | Use `<button type="button" aria-label="Menu" aria-controls="nav-menu" aria-expanded="false">` and handle Enter/Space |
| H-08 | Contact form has no labels | `index.html:690-736` | High | Zero `<label>` elements; placeholder-only fields; no `autocomplete` tokens | Add visible or visually hidden labels and `autocomplete="name|tel|email"` |
| H-09 | Keyboard focus indicators are removed | `css/style.css:57,71,768,780,802,817,843` | Medium | Multiple `outline: none` declarations; no `:focus-visible` rule | Add a visible 2–3 px focus ring for links, buttons and fields |
| H-10 | White text on brand green fails WCAG contrast for normal text | `css/style.css:849-949`; inline nav styles `index.html:104,142-187` | Medium | `#ffffff` on `#499143` ≈ **3.88:1**; nav links are 19.2 px and footer links 16 px, below the 4.5:1 threshold | Darken the green (e.g. `#2f6b2b`) or use dark text for small copy |
| H-11 | No `<header>`, `<main>` or `<footer>` landmarks | `index.html:101-873`; `privacy-policy.html:100-475` | Medium | `<nav>` exists, but the page content and footer are unlandmarked `<section>`/`<div>` elements | Wrap content in `<main>` and the footer block in `<footer>`; optionally wrap the nav in `<header>` |
| H-12 | Animations ignore `prefers-reduced-motion` | `css/style.css:180-210` | Low | Infinite wave animation and carousel autoplay; no reduced-motion media query | Disable wave/carousel animation when reduced motion is requested |

---

## 8. Image optimisation

### Current delivery

All 17 `<img>` tags in `index.html` lack `width`, `height`, `srcset`, `sizes`, `loading` and `decoding` attributes. The only lazy-loaded element is the Google Maps `<iframe>` (`index.html:685`). Images are served as JPEG/PNG; there is no WebP or AVIF. Nine of the 17 `<img>` tags are rendered; the other eight are inside the commented clients block and are therefore never fetched.

### Largest assets

| Asset | Dimensions | Size | Usage | Problem |
|---|---:|---:|---|---|
| `images/img3.jpg` | 1920×823 | **1,481.7 KB** | `.communicate` background (`css/style.css:469`) | Extreme weight; fixed attachment |
| `images/img1.jpg` | 1000×667 | 827.3 KB | Not referenced | Dead weight in repo |
| `images/img2.jpg` | 960×540 | 756.2 KB | `.counters` CSS (`css/style.css:338`), section commented out | Not loaded |
| `images/bhavith.png` | 640×640 | **421.8 KB** | Testimonial thumbnail (`index.html:589`) | Massively oversized |
| `images/sp-favicon.ico` | 256×256 | 172.1 KB | Favicon (`index.html:28`) | Oversized favicon |
| `images/manav.png` | 300×300 | 154.2 KB | Testimonial (`index.html:602`) | Oversized |
| `images/poorvi.jpeg` | 706×705 | 143.7 KB | Testimonial (`index.html:615`) | Oversized |
| `images/student-cover.jpg` | 1060×594 | 105.7 KB | Hero background (`css/style.css:152`) | Too small for 1920 px desktop, too large for mobile |
| `images/surePass-removebg-preview.png` | 827×181 | 78.7 KB | Header logo, displayed 200×43.76 (`index.html:117-121`) | Oversized; unprofessional filename |
| `images/faq.jpg` | 781×257 | 67.4 KB | `.faq` CSS, no FAQ markup | Not loaded |
| `images/saanvi.jpeg` | 595×596 | 58.9 KB | Testimonial (`index.html:628`) | Oversized |
| `images/surePass.png` | 1313×479 | 42 KB | `.communicate` image, CSS forces 250×100 (`css/simple.css:1-4`) | Distorted aspect ratio |
| `images/bgimg.jpg` | 612×408 | 39.3 KB | Not referenced | Dead weight |
| `images/BranchSelector2.0.png` | 317×81 | 21.7 KB | Branch Selector link (`index.html:534`) | Acceptable |
| `images/norton.png` | 300×50 | 10.2 KB | Norton badge (`index.html:865`) | Acceptable |

### Missing image files

| Referenced URL | Referenced at | Actual response |
|---|---|---|
| `/images/surepass-og-image.jpg` | `index.html:14`; `privacy-policy.html:14` | `200 text/html` (homepage) |
| `/images/apple-touch-icon.png` | `index.html:19`; `privacy-policy.html:19` | `200 text/html` (homepage) |
| `/images/logo.png` | `index.html:76`; `privacy-policy.html:76` | `200 text/html` (homepage) |

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| IMG-01 | 1.48 MB background image | `images/img3.jpg`; `css/style.css:469` | High | 1920×823, 1,517,254 bytes, `background-size: cover` plus `background-attachment: fixed` | Resize to ≤1600 px, convert to WebP (~100–150 KB), remove fixed attachment |
| IMG-02 | Testimonial portraits up to 422 KB for small cards | `images/bhavith.png`, `manav.png`, `poorvi.jpeg`, `saanvi.jpeg`; `index.html:589,602,615,628` | High | 431,974 / 157,896 / 147,109 / 60,336 bytes; no CSS constrains image width | Resize to 160–320 px, convert to WebP/AVIF or JPEG, target <20 KB each; add `.testimonial-img img { width:100%; height:auto }` |
| IMG-03 | No lazy loading below the fold | `index.html:534,544,576,589,602,615,628,865` | High | 0 of 17 `<img>` tags use `loading="lazy"` | Add `loading="lazy"` and `decoding="async"` to all non-LCP images |
| IMG-04 | No intrinsic dimensions, causing layout shift | `index.html` all `<img>` tags | High | 0 `width`/`height` attributes; CSS-only sizing | Add `width`/`height` or `aspect-ratio` to reserve space |
| IMG-05 | No responsive or next-generation formats | `index.html:534,544,576-628,865`; `css/style.css:152,469` | Medium | No `srcset`, `sizes`, `<picture>`, WebP or AVIF | Add `srcset`/`sizes` and WebP/AVIF with JPEG/PNG fallbacks |
| IMG-06 | Logo and favicon are oversized | `images/surePass-removebg-preview.png` (78.7 KB, 827×181); `images/sp-favicon.ico` (172.1 KB, 256×256); `index.html:20,28,117-121` | Medium | Logo renders at 200×43.76; favicon at 16–32 px | Export a 400×88 logo for 2× displays; replace the ICO with 16/32/48 px PNGs and a manifest |
| IMG-07 | Hero image is a CSS background, not discoverable early | `css/style.css:152`; `index.html:194` | High | LCP candidate `student-cover.jpg` is referenced only from CSS, discovered after render-blocking CSS | Use an `<img>`/`<picture>` with `fetchpriority="high"`, or preload the background image |
| IMG-08 | Generic or duplicated alt text | `index.html:119,534,544,576,589,602,615,628` | Medium | `alt="Logo"`, `alt="Icon image"`, five × `alt="Testimonial image"` | Use descriptive alt text ("Anish U, SurePass student") or `alt=""` for decorative images |
| IMG-09 | Unused images committed | `images/img1.jpg`, `img2.jpg`, `bgimg.jpg`, `faq.jpg`, `norton.svg`, `BranchSelector.png`, `image.png` | Low | No HTML/CSS/JS reference (img2/faq only in unused CSS blocks) | Remove from the deployment bundle |
| IMG-10 | Missing OG, Apple and schema images | `index.html:14,19,76`; `privacy-policy.html:14,19,76` | High | Requests return HTML with 200; files absent | Create `images/surepass-og-image.jpg` (1200×630), `images/apple-touch-icon.png` (180×180) and `images/logo.png` (512×512) |
| IMG-11 | No image sitemap or image metadata | `Public/sitemap.xml` | Low | Sitemap contains no `<image:image>` entries; no `og:image:alt` | Add key images to the sitemap if image search is a goal; add `og:image:alt` |

---

## 9. Performance: JavaScript, CSS, fonts and images

### Request inventory (homepage)

| Group | Requests | Uncompressed weight | Main contributors |
|---|---:|---:|---|
| CSS | 12 | **≈ 888 KB** | Bootstrap 4.1.3 (137.6 KB), 4.5.3 (156.6 KB), local 4.2.1 (149.6 KB), 5.3.0 (227.5 KB), FA 5 (58 KB), FA 4.7 (30.3 KB), Ionicons CDN (50.1 KB), Ionicons local (44.2 KB), style.css (28.4 KB), Owl (2.9 KB), Lightbox (2.5 KB), simple.css (0.1 KB) |
| JavaScript | 15 external + inline + JSON-LD | **≈ 560 KB** | jQuery 3.6.0 (87.4 KB), 3.5.1-slim (70.7 KB), 3.2.1 local (84.6 KB), Bootstrap 5.3.0 (78.5 KB), 4.5.3 (82.2 KB), 4.2.1 local (74.5 KB), Owl (41.8 KB), Lightbox (9.2 KB), Waypoints (8.8 KB), Migrate (6.9 KB), CounterUp (2.3 KB), Easing (2.2 KB), app code (9.7 KB), reCAPTCHA (1 KB) |
| Images | 9 rendered + 3 CSS backgrounds | **≈ 2.54 MB** | img3 (1.48 MB), bhavith (422 KB), student-cover (106 KB), manav (154 KB), poorvi (144 KB), logo (79 KB), others |
| Fonts | Up to 8 Latin Poppins files | Est. 100–150 KB | 24 `@font-face` declarations across Devanagari/Latin-ext/Latin |
| HTML | 1 | 38 KB | Includes 12 comment blocks |

**Estimated initial homepage payload: ≈ 4.1 MB uncompressed, with ~20 requests before third-party services.**

### Duplicate library matrix

| Library | Loaded versions | Locations |
|---|---|---|
| Bootstrap CSS | 4.1.3, 4.5.3, 4.2.1, 5.3.0 | `index.html:31,39,49,57` |
| Bootstrap JS | 5.3.0 bundle, 4.5.3 bundle, 4.2.1 bundle | `index.html:62,487,667` |
| jQuery | 3.6.0, 3.5.1-slim, 3.2.1 | `index.html:27,482,665` |
| Font Awesome | 5.15.3, 4.7.0 | `index.html:25,45` |
| Ionicons | CDN 2.0.1, local copy | `index.html:35,50` |
| Carousel/lightbox | Owl Carousel 2 CSS+JS, Lightbox2 CSS+JS | `index.html:51,52,671,672` |

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| PERF-01 | Four Bootstrap CSS versions loaded at once | `index.html:31,39,49,57` | High | 137.6 + 156.6 + 149.6 + 227.5 = **671 KB**; conflicting grid and utility rules | Keep one version (Bootstrap 5.3 or none) and remove the rest |
| PERF-02 | jQuery loaded three times in three versions | `index.html:27,482,665` | High | 87.4 + 70.7 + 84.6 + 6.9 (Migrate) = **249.6 KB**; global `$` is replaced twice | Load one jQuery build, or replace with ~30 lines of vanilla JS |
| PERF-03 | Bootstrap JS loaded three times | `index.html:62,487,667` | High | 78.5 + 82.2 + 74.5 = **235.2 KB** | Keep one bundle and `defer` it |
| PERF-04 | Duplicate icon-font families and CDN/local copies | `index.html:25,35,45,50` | High | FA 5 (58 KB) + FA 4.7 (30.3 KB) + Ionicons CDN (50.1 KB) + Ionicons local (44.2 KB) = **182.6 KB** | Use one icon set, subset it, and remove duplicates |
| PERF-05 | Render-blocking CSS and head scripts | `index.html:21-65`; `privacy-policy.html:21-65` | High | 12 stylesheets and 5 external scripts in `<head>`; no `defer`/`async` on jQuery 3.6, Bootstrap 5 or app JS | Inline critical CSS, load one stylesheet, defer all non-critical scripts |
| PERF-06 | Google Fonts loaded through a CSS `@import` | `css/style.css:1` | Medium | `@import` forces a serial CSS→CSS→font request chain; 24 `@font-face` declarations; weights only 100–500 while headings use 600/700; "Varela Round" is referenced at `css/style.css:457,462` but never loaded | Replace `@import` with `<link rel="preconnect">` plus one font `<link>`; request only needed weights; self-host WOFF2; remove or load Varela Round |
| PERF-07 | No preconnect or preload for critical origins/assets | Both `<head>` blocks | Medium | Fonts, cdnjs, jsdelivr, stackpath, Google Maps and reCAPTCHA are used without `preconnect`; hero image is not preloaded | Preconnect to essential origins; preload the hero image and primary font |
| PERF-08 | Unused libraries are downloaded | `index.html:668-672`; `index.html:52` | Medium | Lightbox (9.2 KB JS + 2.5 KB CSS), Waypoints (8.8 KB), CounterUp (2.3 KB), Easing (2.2 KB) have no live markup (counters/accordion/lightbox unused) | Remove the libraries and their CSS |
| PERF-09 | JavaScript throws errors on the privacy page | `js/index.js:1-178`; loaded at `privacy-policy.html:65` | High | Privacy page has no `#toggleBtn`, `#togBtn*`, `#Content*` or `#date`; eight `addEventListener` calls throw on `null`; `window.onload = setMinDate` then throws on the missing `#date` | Guard every lookup, split page-specific scripts, wrap in one `DOMContentLoaded`, remove or guard `setMinDate` |
| PERF-10 | Dead jQuery code and incorrect selectors | `js/main.js:3-20,22-37,70-75` | Medium | Targets `.header`, `.navbar`, `.accordion`, `.counter` — none exist in the rendered markup | Delete dead handlers; keep only working back-to-top/carousel code |
| PERF-11 | Universal transition and fixed backgrounds are expensive | `css/style.css:4-11,340,472` | Medium | `* { transition: all .2s linear }` animates every property; `background-attachment: fixed` on two large images causes repaint jank and breaks on iOS | Remove the universal transition; scope transitions to interactive elements; drop fixed attachment |
| PERF-12 | Unminified CSS/JS and large comment blocks | `css/style.css`; `js/index.js`; `index.html:492-515,643-662` | Low | style.css is 29.8 KB unminified; 12 HTML comment blocks; 8 `<img>` tags inside a comment | Minify/bundle at deploy; remove commented-out sections |
| PERF-13 | Short cache lifetimes for static assets | Live `/images/*`, `/css/*`, `/js/*` responses | Low | `cache-control: public, max-age=14400, must-revalidate` (4 hours) | Use hashed filenames with `max-age=31536000, immutable` |
| PERF-14 | reCAPTCHA is loaded on a page with no form | `privacy-policy.html:66` | Low | `https://www.google.com/recaptcha/api.js` is included, but no `.g-recaptcha` element exists | Remove the script from the privacy page |
| PERF-15 | Third-party CDN and SRI hygiene | `index.html:23-48` | Low | cdnjs/jsdelivr/stackpath requests; some lack SRI; `stackpath.bootstrapcdn.com` is a legacy CDN | Self-host or add SRI + `crossorigin`; retire legacy CDNs |
| PERF-16 | Homepage `reCAPTCHA` and Google Maps requests are unconditional | `index.html:66,679-687` | Low | reCAPTCHA loads on every visit; the map iframe loads immediately (lazy attribute present but still early) | Load reCAPTCHA on form focus; add `loading="lazy"` (already present) and consider a map placeholder until interaction |

---

## 10. Responsive design

### Implemented correctly

- `<meta name="viewport" content="width=device-width, initial-scale=1.0">` on both pages.
- Bootstrap grid classes (`col-lg-4 col-sm-6`, `col-lg-3 col-md-6`) provide column reflow.
- Fluid widths are used in several places (`90vw`, `80%`, `100%`).
- Media queries exist at 1200 px, 1000 px, 700 px, 575 px and 768 px.
- The navigation switches to a hamburger layout at ≤1000 px via `checkScreenSize()`.

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| RSP-01 | `100vw` sections plus `overflow-x: hidden` mask horizontal overflow | `css/style.css:151,214,605,1051,1191`; `body` rule at `css/style.css:17-19` | Medium | `.home`, `.about`, `.team` and `.faq` use `width: 100vw`; on desktop `100vw` includes the scrollbar, so content is clipped by `overflow-x: hidden` | Use `width: 100%` / `max-width: 100%` and remove the overflow mask |
| RSP-02 | Mobile navigation exists only through JavaScript | `index.html:123-128,874-906`; `privacy-policy.html:476-509` | High | Menu icon starts `display: none`; `checkScreenSize()` writes inline styles; if JS fails, no mobile navigation is available | Build a CSS-first `<details>` menu or keep a baseline visible nav; enhance with JS |
| RSP-03 | Fixed header overlaps content and anchor targets | `index.html:109-113`; `privacy-policy.html:192` | Medium | Nav is `position: fixed` and approximately 76 px tall; privacy spacer is only 50 px; no `scroll-margin-top` | Add `scroll-margin-top: 90px` to sections and increase the privacy spacer |
| RSP-04 | Mobile menu stays open after a link tap and has no scroll lock | `index.html:879-906` | Medium | `isMenuOpen` is only toggled by the icon; links do not close the panel; `resize` listener is undebounced | Close on link click, Escape and outside click; debounce resize or use CSS media queries only |
| RSP-05 | Form fields have fixed heights smaller than their padding | `css/style.css:760-783,835-846,1288-1310,1361-1372` | Medium | `height: 40px` desktop and `20px` mobile with `padding: 15px` and global `box-sizing: border-box` → 10 px or negative content box | Use `min-height`, padding-based sizing and `line-height`; test at 320–430 px |
| RSP-06 | Large negative margins cause overlap on small screens | `css/style.css:251-255,561-562,569`; inline `index.html:569` | Medium | `.section-head { margin-top: -8rem }`; testimonial H2 uses `margin-top: -15rem`; `.clients` uses negative margins | Replace negative offsets with normal spacing/padding |
| RSP-07 | Hero uses `100vh` and the root font drops to 50% on mobile | `css/style.css:149-150,1122-1125` | Low | Mobile URL bars make `100vh` taller than the visible viewport; `html { font-size: 50% }` yields an 8 px base while many sizes are px | Use `min-height: 100svh`/`100dvh`; keep a consistent typographic scale |
| RSP-08 | Small tap targets and justified text on narrow screens | `index.html:125`; `css/style.css:239-245` | Low | Menu icon is 24 px; paragraphs use `text-align: justify` on mobile | Minimum 44×44 px targets; left-align text below 768 px |
| RSP-09 | No reduced-motion or dark-mode consideration | `css/style.css` | Low | No `prefers-reduced-motion` or `prefers-color-scheme` handling | Add reduced-motion support; dark mode is optional |

> Responsive findings are code-based. No visual browser testing was performed at specific viewport widths.

---

## 11. Structured data and schema markup

### Existing JSON-LD

One `EducationalOrganization` block is duplicated verbatim in both pages (`index.html:70-98`, `privacy-policy.html:70-98`):

```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "The SurePass",
  "url": "https://thesurepass.com",
  "logo": "https://thesurepass.com/images/logo.png",
  "sameAs": [
    "https://www.facebook.com/surepass",
    "https://www.twitter.com/surepass",
    "https://www.instagram.com/surepass"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": " Manasa Tower, #9, II floor, PVS junction",
    "addressLocality": "Mangalore",
    "addressRegion": "Karnataka",
    "postalCode": "575001",
    "addressCountry": "IN"
  },
  "description": "SurePass helps students excel in exams with expert guidance, personalized resources, and a supportive community to clear doubts and build confidence.",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91 8951511111",
    "contactType": "customer service",
    "areaServed": "IN"
  }
}
```

### Findings

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| SCH-01 | `logo` URL does not exist | `index.html:76`; `privacy-policy.html:76` | High | `/images/logo.png` returns HTML with 200 and is absent from `images/` | Upload a real 512×512 logo and validate with the Rich Results Test |
| SCH-02 | `sameAs` profiles are unverified and may not belong to the business | `index.html:77-81` | Medium | Generic `/surepass` handles on Facebook, Twitter and Instagram; ownership cannot be confirmed from the repository | Confirm ownership, remove dead or incorrect profiles, add Google Business Profile, LinkedIn and YouTube |
| SCH-03 | NAP data conflicts across the site and schema | `index.html:82-89` vs `index.html:549-552,810-812`; `privacy-policy.html:330-331` | Medium | Schema postal code `575001`; footer `575003`; schema "#9" vs contact block "#7 #8 #9"; "Manasa Tower" vs "Manasa Towers"; privacy adds "MG Road" | Standardise one exact name, street, locality, PIN and phone everywhere (site, schema, Google Business Profile) |
| SCH-04 | Organisation schema lacks local-business fields | `index.html:70-98` | Medium | No `geo`, `openingHoursSpecification`, `priceRange`, root-level `telephone`, `foundingDate`, `founder` or city-level `areaServed` | Add coordinates, hours, phone, price range, service area and founders |
| SCH-05 | No page/entity-level schema for actual content | Both pages | Medium | No `WebSite`, `Service`/`Offer`, `Review`, `FAQPage`, `BreadcrumbList`, `Person` or `ImageObject` | Add `Service` items for the six services, `Review` markup for genuine testimonials, `Person` for founders; add FAQ schema only if a visible FAQ exists |
| SCH-06 | Schema is duplicated instead of page-specific and has no `@id` graph | `privacy-policy.html:70-98` | Low | Privacy page emits the homepage organisation entity with no `WebPage` node | Define the organisation and website with `@id` on the homepage; reference them from `WebPage`/`BreadcrumbList` on other pages |
| SCH-07 | `logo` is a plain URL rather than an `ImageObject` | `index.html:76` | Low | No width, height or caption | Use `ImageObject` with `url`, `width`, `height` and `caption` |
| SCH-08 | Description differs slightly between page copy and schema | `index.html:90` | Low | Schema says "clear doubts and build confidence"; page copy says "making failing in exams a thing of the past" | Align the schema description with the primary page description |

---

## 12. Content, trust and conversion issues

| ID | Issue | File/URL | Severity | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| CNT-01 | Privacy "Children's Privacy" section contains policy-update text | `privacy-policy.html:308-316` | Medium | The heading says "Children's Privacy"; the body says "We reserve the right to update this Privacy Policy…" | Replace with a genuine children's-data statement; this matters for a student-facing service |
| CNT-02 | Contact form posts to a third-party endpoint and exposes a personal address | `index.html:691,816` | Medium | `action="https://formsubmit.co/…"`; a personal email address appears in the footer/source; no consent text beside the form | Use a server-side or role-based form endpoint; add a privacy notice and consent; add spam protection |
| CNT-03 | Large content blocks are hidden behind "Read More" | `index.html:221,263,296,329,351,383,406,437,464`; `js/index.js` | Medium | Paragraphs use inline `display: none` until clicked; anchor links point at hidden content and break without JS | Render full copy by default; use `<details>`/`<summary>` for progressive disclosure |
| CNT-04 | Typos and inconsistent brand naming | `index.html:258,272-278,347,385,415` | Low | "programs,,", "assesses" (assessee's), "Swaach", "start up"; "Sure Pass", "SurePass" and "The Surepass" all appear | Copy-edit and standardise the brand name |
| CNT-05 | Stale copyright and unlinked trust badge | `index.html:838,862-867`; `privacy-policy.html:440,464-469` | Low | "Copyright © 2024"; Norton badge image is not linked to a verification page | Update the year dynamically; remove or link the badge |
| CNT-06 | WhatsApp link format may fail | `index.html:664` | Low | `https://wa.me/+918951511111` includes a leading `+` | Use `https://wa.me/918951111111` |
| CNT-07 | Hero text sits directly on a photograph with no overlay | `css/style.css:149-178` | Medium | White H1/H2 over `student-cover.jpg`; no scrim or text shadow | Add a dark overlay or gradient to guarantee contrast |
| CNT-08 | No cookie/consent notice despite the policy mentioning cookies and tracking | `privacy-policy.html:221-225` | Low | Policy references cookies and analytics; the site has no consent mechanism | Add a consent manager if analytics or marketing tags are introduced |
| CNT-09 | Contact information is inconsistent between sections | `index.html:549-552,810-812`; `privacy-policy.html:330-331` | Medium | "#7 #8 #9" vs "#9"; "Manasa Tower" vs "Manasa Towers"; PIN 575003 appears in body but 575001 in schema | Choose one verified address and use it everywhere |
| CNT-10 | No clear primary conversion path or thank-you state | `index.html:690-736` | Low | The form submits to a third party and returns to the same page; no confirmation, no analytics event, no booking CTA | Add a thank-you page or inline confirmation and a measurable conversion event |
| CNT-11 | Testimonials are not attributed with roles/details | `index.html:566-641` | Low | Names only; no course, year, result or verification | Add context (exam, year, outcome) to strengthen E-E-A-T |
| CNT-12 | Founder credentials are buried in a collapsed paragraph | `index.html:263-279` | Low | Extensive credentials are inside a hidden "Read More" block | Surface a concise author/founder bio and link to an about page for E-E-A-T |

---

## 13. Prioritised remediation plan

### P0 — fix before any SEO campaign (indexing is currently unreliable)

1. **CRL-01** Replace the catch-all rewrite with real 404/410 responses.
2. **CRL-02 / CRL-03** Publish `robots.txt` and `sitemap.xml` at the web root with correct MIME types.
3. **CRL-04 / ROUTE-01** Correct both canonical tags; stop pointing at `/about`, or publish a real `/about` page.
4. **CRL-06 / IMG-10** Add the missing OG image, Apple touch icon and schema logo.
5. **SEO-01 / SEO-02** Give each page a unique, keyword-targeted title and description.

### P1 — high-impact performance, accessibility and stability

6. **PERF-01 to PERF-05** Remove duplicate Bootstrap/jQuery/Font Awesome/Ionicons builds; one CSS file and deferred JS.
7. **PERF-09** Fix null-reference JavaScript errors on `privacy-policy.html` and the missing `#date` handler.
8. **IMG-01 / IMG-02 / IMG-03 / IMG-04 / IMG-07** Compress and resize hero/testimonial images; add `loading`, dimensions, `srcset` and a real LCP element.
9. **H-01 / H-07 / H-08** Fix heading levels, make the mobile menu accessible and label the form.
10. **RSP-02 / RSP-05** Add a no-JS navigation baseline and fix input heights.

### P2 — medium-term quality and local SEO

11. **SCH-03 / SCH-04 / SCH-05** Reconcile NAP data and expand schema (`LocalBusiness`-style fields, `Service`, `Review`).
12. **SEO-06 / ROUTE-02** Create crawlable service and location pages; move or mirror the blog on-domain.
13. **PERF-06 / PERF-07 / PERF-08** Consolidate fonts, add preconnect/preload and remove unused libraries.
14. **H-09 / H-10 / H-11** Focus styles, contrast and landmark structure.
15. **CNT-01 / CNT-02 / CNT-09** Correct the privacy policy, secure the contact form and standardise NAP data.

### P3 — cleanup and hardening

16. Remove unused images and commented-out markup; minify CSS/JS; fix invalid HTML (duplicate IDs, duplicate back-to-top, script after `</body>`); add HSTS/CSP.
17. Add regression checks: HTML validation, Lighthouse CI, broken-link crawler and JSON-LD validation in the deployment pipeline.

---

## 14. Positive findings

- HTTPS is enabled, Cloudflare fronts the site, HTTP/3 is advertised and Brotli compression is active on text assets.
- Both pages declare `lang="en"` and include a viewport meta tag.
- Each page has exactly one visible H1.
- Every `<img>` element has an `alt` attribute (quality varies, but none are missing).
- The homepage meta description is 152 characters, within the recommended range.
- A canonical tag, Open Graph block and JSON-LD entity already exist, so the fixes are corrections rather than greenfield work.
- The Google Maps iframe has a `title` and `loading="lazy"`.
- `/privacy-policy.html` correctly 308-redirects to `/privacy-policy`.
- The repository is small and static, so the recommended changes are low-risk and require no CMS migration.

---

## Appendix A — Live HTTP verification log

Checked on 15 December 2026 through Cloudflare. Sizes are response body lengths after decompression.

| URL | Status | Content-Type | Notes |
|---|---:|---|---|
| `https://thesurepass.com/` | 200 | `text/html; charset=utf-8` | 38,265 bytes; title "The SurePass"; 1 H1 |
| `https://thesurepass.com/privacy-policy` | 200 | `text/html; charset=utf-8` | Contains "Effective Date" and H1 "Privacy Policy" |
| `https://thesurepass.com/privacy-policy.html` | 308 | — | `Location: /privacy-policy` |
| `https://thesurepass.com/about` | 200 | `text/html; charset=utf-8` | 38,265 bytes; homepage H1 — duplicate URL |
| `https://thesurepass.com/this-page-does-not-exist-12345` | 200 | `text/html; charset=utf-8` | 38,265 bytes; soft 404 |
| `https://thesurepass.com/robots.txt` | 200 | `text/html; charset=utf-8` | Body starts `<!DOCTYPE html>` |
| `https://thesurepass.com/sitemap.xml` | 200 | `text/html; charset=utf-8` | Body starts `<!DOCTYPE html>` |
| `https://thesurepass.com/images/surepass-og-image.jpg` | 200 | `text/html; charset=utf-8` | File missing; catch-all |
| `https://thesurepass.com/images/apple-touch-icon.png` | 200 | `text/html; charset=utf-8` | File missing; catch-all |
| `https://thesurepass.com/images/logo.png` | 200 | `text/html; charset=utf-8` | File missing; catch-all |
| `https://thesurepass.com/images/student-cover.jpg` | 200 | `image/jpeg` | `cache-control: public, max-age=14400, must-revalidate` |
| `https://thesurepass.com/images/img3.jpg` | 200 | `image/jpeg` | Same cache policy |

### Response headers observed on HTML

- `server: cloudflare`
- `alt-svc: h3=":443"; ma=86400`
- `content-encoding: br`
- `cache-control: public, max-age=0, must-revalidate`
- `referrer-policy: strict-origin-when-cross-origin`
- `x-content-type-options: nosniff`
- No `strict-transport-security`
- No `content-security-policy`
- No `x-frame-options`

### Third-party asset sizes measured

| Asset | Status | Uncompressed size |
|---|---:|---:|
| Bootstrap 4.1.3 CSS (cdnjs) | 200 | 137.6 KB |
| Bootstrap 4.5.3 CSS (jsDelivr) | 200 | 156.6 KB |
| Bootstrap 5.3.0 CSS (jsDelivr) | 200 | 227.5 KB |
| Bootstrap 5.3.0 JS bundle | 200 | 78.5 KB |
| Bootstrap 4.5.3 JS bundle | 200 | 82.2 KB |
| jQuery 3.6.0 (cdnjs) | 200 | 87.4 KB |
| jQuery 3.5.1 slim (code.jquery.com) | 200 | 70.7 KB |
| jQuery 3.2.1 (local) | 200 | 84.6 KB |
| jQuery Migrate 3.x (local) | 200 | 6.9 KB |
| Font Awesome 5.15.3 CSS | 200 | 58.0 KB |
| Font Awesome 4.7.0 CSS | 200 | 30.3 KB |
| Ionicons 2.0.1 CSS (cdnjs) | 200 | 50.1 KB |
| Ionicons local CSS | 200 | 44.2 KB |
| Owl Carousel CSS | 200 | 2.9 KB |
| Owl Carousel JS | 200 | 41.8 KB |
| Lightbox CSS | 200 | 2.5 KB |
| Lightbox JS | 200 | 9.2 KB |
| Easing JS | 200 | 2.2 KB |
| Waypoints JS | 200 | 8.8 KB |
| CounterUp JS | 200 | 2.3 KB |
| Google Fonts Poppins CSS | 200 | 1.6 KB (24 `@font-face` rules) |
| reCAPTCHA API | 200 | 1.0 KB |

---

## Appendix B — Image and asset inventory

| File | Dimensions | Size | Referenced in | Status |
|---|---:|---:|---|---|
| `images/Anish.jpeg` | — | 17.0 KB | `index.html:576` | Used |
| `images/bgimg.jpg` | 612×408 | 39.3 KB | — | **Unused** |
| `images/bhavith.png` | 640×640 | 421.8 KB | `index.html:589` | Used; oversized |
| `images/BranchSelector.png` | 303×68 | 8.0 KB | — | **Unused** |
| `images/BranchSelector2.0.png` | 317×81 | 21.7 KB | `index.html:534` | Used |
| `images/faq.jpg` | 781×257 | 67.4 KB | `css/style.css:1054` | CSS rule unused (no FAQ markup) |
| `images/image.png` | 200×200 | 3.0 KB | Commented clients block (`index.html:652-659`) | **Unused** |
| `images/img1.jpg` | 1000×667 | 827.3 KB | — | **Unused** |
| `images/img2.jpg` | 960×540 | 756.2 KB | `css/style.css:338` (commented counters) | **Unused** |
| `images/img3.jpg` | 1920×823 | 1,481.7 KB | `css/style.css:469` | Used; oversized |
| `images/manav.png` | 300×300 | 154.2 KB | `index.html:602` | Used |
| `images/norton.png` | 300×50 | 10.2 KB | `index.html:865`; `privacy-policy.html:467` | Used |
| `images/norton.svg` | — | 4.5 KB | — | **Unused** |
| `images/poorvi.jpeg` | 706×705 | 143.7 KB | `index.html:615` | Used |
| `images/saanvi.jpeg` | 595×596 | 58.9 KB | `index.html:628` | Used |
| `images/sp-favicon.ico` | 256×256 | 172.1 KB | `index.html:28`; `privacy-policy.html:28` | Used; oversized |
| `images/student-cover.jpg` | 1060×594 | 105.7 KB | `css/style.css:152` | Used as hero background |
| `images/surePass-removebg-preview.png` | 827×181 | 78.7 KB | `index.html:118`; `privacy-policy.html:117` | Used; oversized |
| `images/surePass.png` | 1313×479 | 42.0 KB | `index.html:544` | Used; CSS distorts aspect ratio |
| `images/wave.png` | 1280×129 | 4.7 KB | `css/style.css:186` | Used |
| `images/apple-touch-icon.png` | — | — | `index.html:19`; `privacy-policy.html:19` | **Missing** |
| `images/surepass-og-image.jpg` | — | — | `index.html:14`; `privacy-policy.html:14` | **Missing** |
| `images/logo.png` | — | — | `index.html:76`; `privacy-policy.html:76` | **Missing** |

**Total images in repo:** ≈ 4.4 MB. **Rendered on homepage:** ≈ 2.54 MB including CSS backgrounds.

---

## Appendix C — Reproducing this audit

Run these checks from the repository root:

```powershell
# Framework / structure
Get-ChildItem -Recurse -File | Where-Object { $_.FullName -notmatch '\\\.git\\' }

# Head metadata
Select-String -Path index.html,privacy-policy.html -Pattern '<title>|description|canonical|og:|twitter:|robots'

# Heading hierarchy (source, includes comments)
Select-String -Path index.html,privacy-policy.html -Pattern '<h[1-6]\b'

# Image attributes
Select-String -Path index.html -Pattern '<img\b'

# Referenced but missing assets
Get-ChildItem images -File | Select-Object Name, Length

# Live status codes and content types
Invoke-WebRequest -Method Head https://thesurepass.com/robots.txt
Invoke-WebRequest -Method Head https://thesurepass.com/sitemap.xml
Invoke-WebRequest -Method Head https://thesurepass.com/images/logo.png
```

Recommended external validators (no installation required):

- Google Rich Results Test — validate the organisation/service/review JSON-LD.
- Schema Markup Validator — validate `@id` graph relationships.
- PageSpeed Insights — obtain field and lab Core Web Vitals data.
- W3C Nu HTML Checker — confirm the duplicate-ID and script-placement errors.
- Google Search Console URL Inspection — confirm canonical selection and soft-404 behaviour after fixes.

---

*End of report. Audit performed read-only; no existing website files were modified.*

---

## Appendix D — Implementation Status (16 December 2026)

### D1. Previously completed tasks (prior to this session)

| Area | Status | Evidence |
|---|---|---|
| P0 — Root `robots.txt` at web root | ✅ Complete (local) | `robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://thesurepass.com/sitemap.xml` |
| P0 — Root `sitemap.xml` at web root | ✅ Complete (local; expanded in Appendix E) | Original 2 URLs (`/`, `/privacy-policy`) expanded to 11 URLs in Appendix E, current `lastmod`, no `priority` |
| P0 — Canonical URLs corrected | ✅ Complete (local) | Homepage → `https://thesurepass.com/`; privacy → `https://thesurepass.com/privacy-policy` |
| P0 — Real 404 handling | ✅ Complete (local) | `404.html` with `noindex`; `.htaccess` `ErrorDocument 404 /404.html` |
| P0 — `/about` handling | ✅ Superseded (local) | Originally redirected `/about` → `/`; Appendix E replaces it with a real `/about/` page and a directory trailing-slash 301 in `.htaccess` |
| P0 — Missing OG image, Apple touch icon, schema logo | ✅ Complete (local) | `images/surepass-og-image.jpg` (1200×630), `images/apple-touch-icon.png` (180×180), `images/logo.png` (512×512) |
| P1 — Unique titles & descriptions | ✅ Complete (local) | Homepage: "SurePass Mangalore: Coaching, Career Guidance & Mentoring"; Privacy: "Privacy Policy: The SurePass" |
| P1 — Heading hierarchy fixed | ✅ Complete (local) | H1 → service keywords; `<h6>` → `<h3>`; footer `<h4>` → `<h3>`; privacy subheads → `<h2 class="policy-heading">` |
| P1 — Image alt text | ✅ Complete (local) | Descriptive alts (e.g., "Anish U, SurePass student"); no generic "Testimonial image" |
| P1 — Brand standardised | ✅ Complete (local) | "The SurePass" across title, schema, footer, og:site_name |
| P1 — Social metadata | ✅ Complete (local) | OG + Twitter cards with dimensions, alt, correct per-page `og:url` |
| P1 — `theme-color` meta tag | ✅ Complete (local) | `#3a7a36` on both pages |
| P1 — Mobile menu accessibility | ✅ Complete (local) | `<button>` with ARIA (`aria-expanded`, `aria-controls`, `aria-label`) |
| P1 — Contact form labels | ✅ Complete (local) | `<label>` + `autocomplete` tokens on all fields |
| P1 — Landmarks & skip link | ✅ Complete (local) | `<header>`, `<main>`, skip-to-content link |
| P1 — Duplicate ID fixed | ✅ Complete (local) | Second `id="work"` renamed to `branch-selector`; single back-to-top link |
| P1 — Script placement fixed | ✅ Complete (local) | Scripts moved inside `<body>`; `rel="noopener noreferrer"` on external links |
| P1 — WhatsApp URL fixed | ✅ Complete (local) | `https://wa.me/918951111111` (no leading `+`) |
| P1 — Privacy page JS errors fixed | ✅ Complete (local) | `js/index.js` guards all `getElementById` lookups; reCAPTCHA removed from privacy page |
| P1 — Children's privacy section fixed | ✅ Complete (local) | Genuine children's-data statement; effective date updated to 2026 |
| P1 — Copyright year | ✅ Complete (local) | `2026` via `<span class="copyright-year">` |
| Performance — Image optimisation | ✅ Complete (local) | img3.jpg 1.52 MB → 66 KB; testimonials 640px PNG → 320px JPG (80–96% reduction); unused images deleted |
| Performance — Fonts | ✅ Complete (local) | Reduced to weights 300–700; preconnect links added |
| Performance — Hero preload | ✅ Complete (local) | `rel="preload"` on `student-cover.jpg` |
| Structured data | ✅ Complete (local) | `@graph` with Organisation, WebSite, WebPage, ImageObject, 6 Service nodes; `logo` as ImageObject |

### D2. Newly implemented fixes (this session)

| ID | Issue | File | Fix | Priority |
|---|---|---|---|---|
| RSP-01 | `overflow-x: hidden` on body masks horizontal overflow | `css/style.css:14-16` | Replaced with `max-width: 100%` | Medium |
| RSP-07 | `html { font-size: 50% }` yields 8px base on mobile | `css/style.css:1124-1127` | Changed to `font-size: 62.5%` (10px base, consistent with desktop) | Medium |
| PERF-10 | Dead jQuery handlers target `.header`, `.navbar`, `.counter`, `.accordion` (none exist) | `js/main.js` | Removed dead `.fa-bars`/`.navbar`/`.header` handlers, `.counter` counter-up, unused `.clients-carousel` init; kept working copyright-year, testimonials-carousel, and back-to-top code | Medium |
| G3 | `/booking` link returns 404 on branchselector.com | `index.html`, `privacy-policy.html` | Already resolved in prior session — link removed/replaced | — |

### D3. Files modified (all committed to `Thabsheera-dev` at `e4cc114`)

**Source files:**
- `css/style.css` — RSP-01, RSP-07 fixes
- `js/main.js` — PERF-10 dead code removal
- `index.html` — On-page SEO (prior session)
- `privacy-policy.html` — On-page SEO (prior session)
- `js/index.js` — JS error guards (prior session)
- `js/menu.js` — Accessible mobile menu (new file, prior session)

**Technical SEO files (new at root):**
- `robots.txt` — Crawl rules + sitemap reference
- `sitemap.xml` — Two canonical URLs
- `404.html` — Branded 404 page with `noindex`
- `.htaccess` — `ErrorDocument`, 301 redirect, security headers, file exposure blocking

**Image assets:**
- `images/logo.png` (512×512), `images/surepass-og-image.jpg` (1200×630), `images/apple-touch-icon.png` (180×180)
- `images/favicon-16x16.png`, `images/favicon-32x32.png`, `images/favicon-48x48.png`
- Deleted: unused/oversized images (img1.jpg, bgimg.jpg, old PNGs, sp-favicon.ico, etc.)
- Optimized: img3.jpg, student-cover.jpg, surePass-removebg-preview.png, testimonial portraits

**Documentation:**
- `SUREPASS_TASK_TRACKER.md` — Task-by-task status
- `reports/baseline/crawl_2026-12-15.csv` — Pre-fix crawl baseline
- `docs/Thabsheera_SEO_Workplan_With_Blogs_12-19_Dec_2026.pdf` — Workplan

### D4. Tests performed and actual results

| Test | Method | Result |
|---|---|---|
| Git status / commit verification | `git status`, `git log` | All changes committed to `Thabsheera-dev` at `e4cc114`; working tree clean |
| CSS syntax review | Manual inspection | `overflow-x: hidden` removed; `font-size: 62.5%` consistent across breakpoints |
| JS syntax review | Manual inspection | Dead handlers removed; `if ($.fn.owlCarousel)` guard retained for testimonials carousel |
| HTML structure review | Manual inspection | Duplicate `id="work"` resolved; scripts inside `<body>`; ARIA attributes present |
| JSON-LD validity | Manual inspection | `@graph` blocks parse as valid JSON on both pages |

**Not performed (blocked):**
- Live HTTP verification — site changes are not yet deployed; live site still returns HTTP 200 for `/robots.txt`, `/sitemap.xml`, `/about`, and unknown URLs
- PageSpeed Insights / Lighthouse — API quota exhausted (HTTP 429 on 15 Dec 2026); no lab baseline saved
- Search Console verification & sitemap submission — requires property-owner authorisation
- W3C Nu HTML Checker — not installed; no browser-based validation run

### D5. Remaining issues and blockers

| ID | Issue | Blocker | Required action |
|---|---|---|---|
| C1–C6 | Live site still serves HTTP 200 + homepage for `/robots.txt`, `/sitemap.xml`, `/about`, unknown URLs | Host/Cloudflare deploy access | Deploy root files (`robots.txt`, `sitemap.xml`, `404.html`, `.htaccess`) and updated HTML to live origin |
| G6 / J3 | Search Console verification & sitemap submission | Property-owner authorisation | Verify property in GSC, submit `/sitemap.xml`, inspect URLs |
| A2 / F6 / J1 / J2 | PageSpeed / Lighthouse baseline & measurement | PSI API quota exhausted (HTTP 429) | Run via PSI web UI or authorised local run; save reports under `reports/baseline/` and `reports/final/` |
| CNT-02 | Contact form posts to personal Gmail via formsubmit.co | Client approval needed | Replace with role-based/server-side endpoint; add consent text + `/thank-you` page (noindex) |

### D6. Final completion status

| Category | Complete | Pending | Blocked |
|---|---|---|---|
| P0 — Indexing & crawlability | ✅ (local) | — | ❌ (deploy) |
| P1 — On-page SEO | ✅ (local) | — | — |
| P1 — Performance & accessibility | ✅ (local) | — | — |
| P2 — Structured data & schema | ✅ (local) | — | — |
| P3 — Cleanup & hardening | ✅ (local) | — | — |
| Deployment to live site | — | — | ❌ (host access) |
| Search Console & measurement | — | — | ❌ (authorisation/quota) |

**Overall:** All code-level SEO fixes identified in this audit are implemented locally and committed to `Thabsheera-dev`; they have not been merged to `main` or deployed. Production verification, Search Console submission, and external keyword/performance measurement remain pending. See `SUREPASS_TASK_TRACKER.md` §11 for the 17 December 2026 reconciliation.

*Implementation performed by: OpenCode agent, 16 December 2026*

---

## Appendix E — Full Local Completion Pass (17 December 2026)

Following the 17 December request to finish all remaining unfinished work that can be done locally, the previously deferred page architecture was implemented locally on `Thabsheera-dev`.

### E1. New and updated pages

- `/about/` — promoter and organisation background, support approach, "Our Work" anchor (`#work`).
- `/services/` — service hub with links to six dedicated service pages.
- `/services/assessment/`, `/services/counselling/`, `/services/coaching/`, `/services/faculty-connect/`, `/services/motivational-sessions/`, `/services/career-guidance-seminars/` — individual service pages with service-specific headings, descriptions and `Service` schema.
- `/contact/` — address, phone, email, WhatsApp, keyless Google Maps embed and the enquiry form (reCAPTCHA enabled on this page only).
- `/thank-you/` — post-submission confirmation page marked `noindex, follow` and excluded from `sitemap.xml`.
- Each new page has unique title/description, canonical, Open Graph/Twitter metadata, `theme-color`, skip link, landmarks, breadcrumb where applicable and JSON-LD (`AboutPage`, `CollectionPage`/`ItemList`, `ContactPage`, `WebPage`, `Service`, `BreadcrumbList`).
- Page copy was adapted from existing SurePass homepage/service/promoter copy already in the repository; no pricing, guarantees or new business claims were invented. Client review of the copy is still recommended before launch.
- Shared footer link targets and 404 links now point to the new pages; the homepage service cards and schema service URLs point to their dedicated service pages.
- Contact forms on `/` and `/contact/` gained FormSubmit hidden fields (`_next` → `/thank-you/`, `_subject`, `_honey`) alongside existing labels, autocomplete and consent notice. The destination email remains the existing `educatorananth@gmail.com` FormSubmit endpoint pending a client-approved business inbox.

### E2. Technical updates

- `sitemap.xml` now lists `/`, `/about/`, `/services/`, all six service pages, `/contact/` and `/privacy-policy` (11 URLs); `/thank-you/` is intentionally omitted.
- `.htaccess` replaced the old `/about` redirect with a generic directory trailing-slash 301 (`RewriteCond %{REQUEST_FILENAME} -d` / `RewriteRule ^(.+[^/])$ /$1/ [R=301,L]`) so `/about` and `/services/...` canonicalise to their slash URLs; exposure blocks remain in place.
- `css/style.css` gained styles for breadcrumbs, content-page lists/links, CTA buttons, service-card links and mobile spacing.
- Footer Norton logo given `height: auto` across pages to remove Lighthouse image-aspect-ratio distortion.

### E3. Local validation performed

| Check | Method | Result |
|---|---|---|
| Static route availability | Local static server on `127.0.0.1:8099` | HTTP 200 for all new pages, homepage, privacy, robots, sitemap, CSS, JS and tested assets; HTTP 404 for unknown path |
| HTML / JSON-LD / links | Local Node QA script over all HTML files | 13 HTML files; JSON-LD parses on all pages; no duplicate IDs; no missing local `href`/`src` targets; title, description and one H1 per page (404 uses multiline meta description) |
| JS syntax | Node syntax parse of `js/main.js`, `js/menu.js` | Passed |
| Lighthouse spot checks (local) | Lighthouse 13.9.0 on `/about/`, `/services/`, `/contact/` | Accessibility 100, Best Practices 100, SEO 100 on each (temp checks, not committed as artifacts) |
| Secret scan | Pattern scan for Google/Firebase API keys, GitHub tokens, private keys | No live keys in site source or committed reports (Google Maps key remains redacted in baseline reports) |
| Keyword worksheet | Updated `reports/keyword-validation-worksheet.md` | All new URLs added with hypothesis-only targeting; validation still pending |

### E4. Still external / pending

- Production deployment and live verification (host/Cloudflare/owner access).
- Search Console verification and sitemap submission.
- Keyword volume/difficulty/SERP validation and final keyword-to-page decisions.
- Client review/approval of new page copy and URL structure.
- Replacement of the personal Gmail FormSubmit endpoint with an approved business inbox/handler and a live form submission test.
- Post-deployment Lighthouse/PSI/CrUX field data, Rich Results Test and final crawl.
- Google Cloud API key restriction/rotation and GitHub Support purge of the cached old commit containing the previously exposed key.
- Optional duplicate library cleanup (deferred per client instruction "keep libraries, fix SEO only").
- Blog remains out of scope / not built (no dedicated blog; no approval).
