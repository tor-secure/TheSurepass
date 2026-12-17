# TheSurePass — SEO Workplan Task Tracker

**Site audited:** https://thesurepass.com  
**Repository:** `tor-secure/TheSurepass`  
**Branch inspected:** `Thabsheera-dev` at commit `d08cf04` (`Structured data, social metadata and brand consistency`), with additional local edits
**Workplan:** `docs/Thabsheera_SEO_Workplan_With_Blogs_12-19_Dec_2026.pdf` — page 7 (`thesurepass.com`) plus page 2 standards and page 12 blog rules
**Tracker date:** 15 December 2026  
**Owner:** Thabsheera  
**Hard deadline:** 19 December 2026  
**Scope:** `thesurepass.com` only. The workplan covers eight domains; this tracker covers only site 07.

> **Current-state warning:** This tracker was initially written against an older repository state. Use §11 (17 December 2026 update) and the implementation addendum in `SUREPASS_AUDIT.md` Appendix D for the current status; the day-by-day tables and §2.1 below are historical.
>
> **Change handling:** Source edits are committed and pushed to `origin/Thabsheera-dev` (HEAD `c289fec` plus the 17 December follow-up commit). They have **not** been merged to `main` or deployed to the live site.

---

## 1. Status legend

| Status | Meaning |
|---|---|
| ✅ Completed | Required output exists and was verified in the repository or live site. For "review" tasks this means the review was done, not that the underlying defects were fixed. |
| 🟡 Partial | Some required work exists, but a material part is missing, inconsistent or unverified. |
| ⛔ Pending | Required output is absent and the task has not been implemented. |
| 🚫 Blocked | Cannot be completed with the access/tools currently available (hosting config, Search Console, PageSpeed quota). |
| ➖ N/A | Verified as not applicable to this site under the workplan. |
| ❌ Failed | Acceptance criterion is currently not met. |

**Important distinction:** the workplan's audit/review day and implementation days are separate. Repository changes can be complete locally while the live deployment still has the corresponding defect.

---

## 2. Executive summary

### 2.1 Current-state reconciliation (15 December 2026)

| Area | Current status | Evidence / next action |
|---|---|---|
| Local technical SEO files | Present | Root `robots.txt`, `sitemap.xml`, `404.html` and Apache/LiteSpeed `.htaccess` exist. Sitemap and crawler files contain the expected canonical URLs and sitemap reference. |
| Local on-page SEO | Implemented | Homepage and privacy page have unique titles, descriptions, canonicals and social metadata. Homepage has a location/service H1. Both JSON-LD blocks parse as JSON; the homepage includes a service graph. |
| Local accessibility/performance edits | Partially implemented | Images have alt text and sizing (one missing size was fixed); the contact form has labels/autocomplete; motion-reduction and focus styles exist. This session also fixed the duplicate section ID, duplicate back-to-top link, broken appointment destination, and guarded carousel initialization when its plugin is absent. |
| Live crawlability/routing | **Failing; host access needed** | Read-only checks returned `200 text/html` for `/robots.txt`, `/sitemap.xml`, `/about`, and a nonexistent URL. The local `.htaccess` rules are not reflected by the live responses. Confirm the origin/deployment and Cloudflare rules, deploy the right configuration, then recheck response codes and content types. |
| Live assets / schema image URLs | **Unverified/failing at edge** | Live logo and OG image URLs currently return `200 text/html`, not image content. Verify the deployed asset bundle and remove any catch-all rewrite that serves the homepage for asset paths. |
| Forms and external actions | Partial / approval required | Labels/autocomplete are present. The form endpoint still uses a personal inbox; submission was not tested. Obtain an approved role-based endpoint and approval for consent/thank-you behavior before changing or submitting the form. |
| Measurement and indexing | Blocked | No saved Lighthouse/PageSpeed baseline or Search Console verification/submission is available. Use PSI UI or an authorized local run and submit the sitemap only with property-owner authorization. |
| SurePass blog | N/A | The supplied PDF says no dedicated SurePass blog was found and assigns no SurePass blog publishing. Do not create or publish posts for this domain. |

The initial scorecard below is a **historical audit snapshot**, not the current completion count.

### 2.2 Historical scorecard (superseded)

| Workplan day | Tasks | ✅ | 🟡 | ⛔ | 🚫 | ➖ / ❌ | Overall |
|---|---:|---:|---:|---:|---:|---:|---|
| 12 Dec — Audit, weak points, keyword mapping | 9 | 2 | 3 | 3 | 1 | 0 | Audit largely done; keyword work not started |
| 13 Dec — Review / contingency | 2 | 0 | 1 | 0 | 0 | 1 ➖ | Access and blockers not formally confirmed |
| 14 Dec — Technical SEO and crawlability | 9 | 1 | 3 | 5 | 0 | 0 | **Overdue. Zero P0 fixes implemented** |
| 15 Dec — On-page SEO and keywords | 6 | 0 | 2 | 4 | 0 | 0 | **Due today. Not started** |
| 16 Dec — Content, links, schema, social | 9 | 2 | 2 | 5 | 0 | 0 | Offering confirmed; brand/schema/social unresolved |
| 17 Dec — Mobile performance and CWV | 6 | 0 | 1 | 4 | 1 | 0 | Not started; measurement blocked |
| 18 Dec — QA, security, indexing | 7 | 1 | 4 | 2 | 0 | 0 | Re-crawl done; defects remain |
| 19 Dec — Handover | 3 | 0 | 1 | 1 | 1 | 0 | No baseline and no fixes to hand over |
| Blog / content publishing | 2 | 1 | 0 | 0 | 0 | 1 ➖ | Correctly excluded; verified no on-domain blog |
| Acceptance targets | 3 | 0 | 0 | 0 | 2 | 1 ❌ | Not met |
| **Total** | **56** | **7** | **17** | **24** | **5** | **3** | **13% fully complete; no SEO fix shipped** |

### 2.3 What was complete at the initial audit

Only review/verification tasks are complete:

1. **A4** — Titles, descriptions, headings, images, internal links, content gaps, accessibility and mobile layout were reviewed.
2. **A5** — HTTPS, mixed content, public headers and accidental exposure were reviewed.
3. **C7** — HTTPS and HTTP-to-HTTPS redirection were verified working.
4. **E1** — The actual service offering was identified from the page content.
5. **E7** — No existing functionality was changed or broken during this review.
6. **G1** — The live site was re-crawled and status codes were recorded.
7. **I1** — Blog navigation and CMS were verified: no on-domain blog exists.

### 2.4 What was not complete at the initial audit

- **0 of 6 P0 indexing fixes** have been implemented.
- **0 of 6 on-page tasks** are complete.
- **0 of 6 performance tasks** are complete; performance measurement is blocked.
- The 14 December technical day is **one day overdue** as of 15 December.
- There is **no saved Lighthouse/PageSpeed baseline** and **no keyword map**.
- The contact form, the `/booking` link and the privacy-page JavaScript are still defective.

### 2.5 Top critical problems, in SEO-impact order

| # | Problem | Evidence | Impact |
|---:|---|---|---|
| 1 | Every unknown URL returns HTTP 200 with the homepage (soft 404) | `/no-such-page-abc123`, `/about`, `/services`, `/contact`, `/blog`, `/about-us` all return `200 text/html` and the 38,265-byte homepage; missing images return the same HTML | Search engines can index infinite duplicate URLs; missing assets are never reported; crawl budget and trust are damaged |
| 2 | `robots.txt` is not served at the domain root | `Public/robots.txt` exists; live `https://thesurepass.com/robots.txt` returns `200 text/html` starting `<!DOCTYPE html>` with `cache-control: max-age=14400` | Crawlers cannot read crawl rules or the sitemap reference |
| 3 | `sitemap.xml` is not served | `Public/sitemap.xml` exists; live `/sitemap.xml` returns the homepage HTML; only 2 URLs; `lastmod` 2025-01-14 | No reliable sitemap discovery; stale signals |
| 4 | Both pages canonicalise to a duplicate non-page | `index.html:53` and `privacy-policy.html:53` both contain `href="https://thesurepass.com/about"`; `/about` returns the homepage and is absent from the sitemap | Canonical consolidation points to the wrong URL on 100% of indexable pages |
| 5 | Duplicate title and description on both pages | Both titles are `The SurePass` (12 characters); both descriptions are the same 152-character string | No page-level keyword targeting; weak SERP differentiation |
| 6 | Missing social/favicon/schema image assets | `/images/surepass-og-image.jpg`, `/images/apple-touch-icon.png`, `/images/logo.png` all return HTML 200 and do not exist in `images/` | Broken social previews, broken Apple icon, invalid organisation logo |
| 7 | Privacy page throws JavaScript errors | `privacy-policy.html:65` loads `js/index.js`, which requires `#toggleBtn`, `#textContent`, `#togBtn*`, `#Content*` and `#date`; privacy page has none of those IDs | Runtime errors on every privacy visit; no graceful degradation |
| 8 | Homepage payload is approximately 4.1 MB uncompressed | 12 stylesheets (≈888 KB), 18 script occurrences (≈560 KB), images ≈2.54 MB; `img3.jpg` alone is 1,481.7 KB | Poor mobile LCP/INP, high data cost, weak Core Web Vitals |
| 9 | Organisation data conflicts across the site | Schema PIN `575001` vs footer `575003`; `#9` vs `#7 #8 #9`; `Manasa Tower` vs `Manasa Towers`; `MG Road` only on privacy page | Weak local entity trust; conflicting NAP signals |
| 10 | Key external conversion link is broken | `https://www.branchselector.com/booking` returns HTTP 404; linked from `index.html:792` and `privacy-policy.html:393` | Lost conversion path and a broken outbound link |

---

## 3. Task-by-task tracker

### 3.1 12 December — Audit, weak points and keyword mapping

Workplan requirements: export SEO/speed reports; crawl public pages; review titles, descriptions, headings, images, internal links, content gaps, accessibility and mobile layout; review HTTPS, mixed content, headers and accidental exposure; build a weak-point register; map primary/secondary keywords; rank P0/P1/P2 and obtain approval.

| ID | Requirement | Status | Evidence (file / URL) | Actual problem | Exact recommended action | Priority | Effort |
|---|---|---|---|---|---|---|---|
| A1 | Export WebSec SEO report or approved equivalent; record URL, timestamp, score and tool limits | ⛔ Pending | No WebSec report in the repository. `Get-ChildItem -Recurse` shows only site files, `README.md`, `LICENSE`, `package-lock.json`, and the new untracked `SUREPASS_AUDIT.md` | The required baseline artifact does not exist in the repo | Export the WebSec report to `reports/baseline/websec-2026-12-15.pdf`; add a short `reports/README.md` recording URL, timestamp, score and limitations | P1 | S |
| A2 | Capture PageSpeed Insights / Lighthouse mobile and desktop for homepage and key templates; save reports | 🚫 Blocked | PSI API returned HTTP 429 ("Quota exceeded … Queries per day") for both mobile and desktop on 15 Dec 2026. `lighthouse` is not installed. No report files exist | No lab baseline; before/after comparison is impossible today | Run PSI through the web UI or `npx lighthouse` for `/` and `/privacy-policy` at mobile and desktop; save HTML + JSON under `reports/baseline/`; label lab vs field | P1 | M |
| A3 | Crawl public pages: status codes, redirects, canonical, robots, sitemap, indexability, broken links, duplicates | 🟡 Partial | A crawl was performed ad hoc; results are recorded in §9. No crawl export or crawl-tool project exists in the repo | Findings are reproducible only by re-running manual checks; no artifact for handover | Run a crawler (Screaming Frog or equivalent); export CSV including status, redirect chain, canonical, meta robots, indexability and duplicates; save under `reports/baseline/` | P1 | M |
| A4 | Review titles, descriptions, headings, images, internal links, content gaps, accessibility and mobile layout | ✅ Completed (review) | Findings in §3.4, §3.5, §3.6 and §5. Examples: `index.html:8`, `index.html:196`, `index.html:323`, `index.html:690-737`, `css/style.css:9` | The review is complete; the defects are still live | Convert each finding into the fix listed in this tracker; do not re-audit before fixing | P1 | — |
| A5 | Review HTTPS, mixed content, public security headers and accidental exposure | ✅ Completed (review) | `http://` references in `index.html`, `privacy-policy.html`, `css/*.css`, `js/*.js`: 0. Live headers: no HSTS, CSP or X-Frame-Options. `/README.md` returns `200 text/markdown`; `/lib/lightbox/links.php` returns `200 application/x-httpd-php` | HTTPS is good, but headers and exposure hygiene are weak | Implement the header and exposure fixes in §3.7 (G5) | P1 | — |
| A6 | Weak-point register with URL, evidence, severity, impact, proposed fix, owner, estimated effort and due date | 🟡 Partial | `SUREPASS_AUDIT.md` contains URL, evidence, severity and fix columns. It does **not** contain impact, owner, estimated effort or due date | Register is not yet a workplan-grade tracker | Extend the register using this file's ID, priority, effort and owner fields; keep one row per finding | P2 | S |
| A7 | Map primary and secondary keywords to each target page; verify intent, relevance and overlap | ⛔ Pending | No keyword map artifact exists. `<title>` is brand-only on both pages. No volume/difficulty source is recorded | There is no documented keyword-to-URL mapping | Approve the proposed map in §4, then validate each term in Search Console / Keyword Planner / Ahrefs and record volume and difficulty only when sourced | P1 | M |
| A8 | Mark keyword match, mismatch, missing coverage or cannibalisation | ⛔ Pending | All six services are sections on `/` (`index.html:316-480`); there are no service URLs. Brand appears as "SurePass", "Sure Pass", "The Surepass" and "TheSurePass" | Multiple service intents compete on one URL; brand targeting is fragmented | Mark each proposed URL as match/mismatch/missing in §4; split service intents onto dedicated URLs before targeting them | P1 | M |
| A9 | Rank P0 blockers, P1 high-impact and P2 enhancements; obtain approval for risky changes | 🟡 Partial | `SUREPASS_AUDIT.md` §13 contains a P0–P3 plan. No approval record, owner sign-off or change ticket exists | Plan exists; approval does not | Approve the six P0 fixes in §6 today; record approver, date and ticket/reference | P0 | S |

---

### 3.2 13 December — Review / contingency

| ID | Requirement | Status | Evidence | Actual problem | Exact recommended action | Priority | Effort |
|---|---|---|---|---|---|---|---|
| B1 | Review audit backlog, access and dependencies; flag blockers for Monday | 🟡 Partial | Blockers identified: hosting rewrite/404 config is not in the repo; GSC ownership is unverified; PSI quota is exhausted; no visual browser tooling is installed. No 13 Dec review record exists | Dependencies are known but not formally confirmed with the client/host | Confirm: (a) who controls the web root/Cloudflare, (b) who owns Search Console, (c) approval to change canonicals/redirects. Record names and dates in this file | P1 | S |
| B2 | No mandatory Sunday work | ➖ N/A | Workplan explicitly says "no mandatory work assumed" for 13 Dec | — | No action | — | — |

---

### 3.3 14 December — Technical SEO and crawlability

**This day is overdue. The site still has every P0 defect below.**

| ID | Requirement | Status | Evidence (file / URL) | Actual problem | Exact recommended change | Priority | Effort |
|---|---|---|---|---|---|---|---|
| C1 | Fix crawl/index blockers | ⛔ Pending | `/no-such-page-abc123`, `/about`, `/about/`, `/about-us`, `/services`, `/contact`, `/blog` all return `200 text/html` with the homepage title `The SurePass` and 38,265 bytes | Every invented URL is a valid 200 page; search engines can index unlimited duplicates | Remove the catch-all rewrite. Serve a real 404 for unknown paths. If the host is Cloudflare Pages, add a root `404.html` and remove any `/* /index.html 200` rule; on Apache use `ErrorDocument 404 /404.html`; on nginx use `try_files $uri $uri/ =404` | **P0** | M |
| C2 | Publish and serve `robots.txt` | ⛔ Pending | `Public/robots.txt` is tracked; no root `robots.txt`. Live `/robots.txt` → `200 text/html`, body begins `<!DOCTYPE html>`, `cache-control: max-age=14400` | Crawlers receive HTML instead of directives; the sitemap reference is unreadable | Create root `robots.txt` with the content in §5.1; verify `200 text/plain`; keep `Public/` only if it is the actual publish directory | **P0** | S |
| C3 | Publish and serve `sitemap.xml` | ⛔ Pending | `Public/sitemap.xml` is tracked; no root `sitemap.xml`. Live `/sitemap.xml` → `200 text/html` (homepage). Local sitemap: 2 URLs, `lastmod` 2025-01-14 | No discoverable sitemap; listed URLs conflict with the canonical tags | Create root `sitemap.xml` with canonical URLs and a current `lastmod`; drop `priority`; verify `200 application/xml` | **P0** | S |
| C4 | Correct canonical URLs | ⛔ Pending | `index.html:53` → `https://thesurepass.com/about`; `privacy-policy.html:53` → the same. `/about` returns the homepage; the sitemap lists `/` and `/privacy-policy`, not `/about` | Every page points its canonical at a duplicate URL; sitemap and canonical disagree | Homepage canonical → `https://thesurepass.com/`; privacy canonical → `https://thesurepass.com/privacy-policy`. Use absolute HTTPS URLs with no trailing slash except root | **P0** | S |
| C5 | Fix redirects | 🟡 Partial | Working: `http://` → `301 https://`; `www` → `301 apex`; `/index.html` → `308 /`; `/privacy-policy.html` → `308 /privacy-policy`; `/privacy-policy/` → `308 /privacy-policy`. Broken: `/about` and `/about/` both `200` with duplicate homepage content | Most redirects are correct; the `/about` duplicate is unresolved and is reinforced by the canonical tag | Either 301 `/about` and `/about/` to `/`, or build a real `/about` page and canonicalise it correctly. Do not leave both as 200 duplicates | **P0** | S |
| C6 | Fix 404 handling for pages and assets | ⛔ Pending | Unknown pages return the homepage. `/images/surepass-og-image.jpg`, `/images/apple-touch-icon.png`, `/images/logo.png`, `/package.json`, `/.env`, `/.git/config` all return `200 text/html` (homepage) | Missing assets are indistinguishable from pages; monitoring and crawlers cannot detect 404s | Add `404.html`; return HTTP 404/410 at the host; explicitly exclude `/images/*`, `/css/*`, `/js/*`, `/lib/*`, `*.xml`, `*.txt`, `*.ico`, `*.webmanifest` from any fallback. Verify each missing asset returns 404, not HTML | **P0** | M |
| C7 | Check HTTPS | ✅ Completed | `http://thesurepass.com/` → `301 https://thesurepass.com/`; TLS negotiation succeeds; Cloudflare advertises HTTP/3 | HTTPS is correct. HSTS is absent (see G5) | Keep HTTPS redirect; add HSTS at the edge | P2 | S |
| C8 | Check duplicate URLs | 🟡 Partial | `/about` and `/about/` both `200` with the homepage. `/index.html` 308s to `/`; `/privacy-policy.html` and `/privacy-policy/` 308 to `/privacy-policy`. Query-string URLs return 200 (normal) | One duplicate content group remains: `/`, `/about`, `/about/` all render the same HTML; two of them are not canonical | Redirect `/about` and `/about/` to `/` (or publish a real page); keep one host, one protocol and one path per document | **P0** | S |
| C9 | Check public/private indexing boundaries and accidental exposure | 🟡 Partial | No admin/private routes exist. No `noindex` anywhere. `/README.md` → `200 text/markdown`; `/lib/lightbox/links.php` and `/lib/waypoints/links.php` → `200 application/x-httpd-php` with PHP source. `/.env` and `/.git/config` return the homepage (catch-all, not real files) | Repository documentation and PHP source are publicly retrievable; no explicit index controls | Block `README.md`, `*.php`, `package-lock.json`, `package.json`, `.git/*`, `.env` at the edge and return 404. Add `noindex` only to non-content pages such as a future thank-you page. Do not add `noindex` to `/` or `/privacy-policy` | P1 | S |

---

### 3.4 15 December — On-page SEO and keyword alignment

| ID | Requirement | Status | Evidence (file / line) | Actual problem | Exact recommended change | Priority | Effort |
|---|---|---|---|---|---|---|---|
| D1 | Unique, keyword-targeted titles | ⛔ Pending | `index.html:8` and `privacy-policy.html:8` both `<title>The SurePass</title>` (12 characters). Characters verified: 12 | Brand-only title; no service, location or intent; identical on both pages | Homepage: `SurePass Mangalore: Coaching, Career Guidance & Mentoring` (58 chars). Privacy: `Privacy Policy: The SurePass` (29 chars). Keep each under ~60 characters; a pipe separator is also valid in the actual tag | P1 | S |
| D2 | Unique, intent-specific meta descriptions | ⛔ Pending | `index.html:7` and `privacy-policy.html:7` are identical 152-character descriptions; verified equal | Duplicate description; no location, service list or CTA; privacy page inherits marketing copy | Homepage: `SurePass in Mangalore offers exam coaching, career counselling, psychometric assessment and mentoring for students from LKG to PhD. Book a session today.` Privacy: `How The SurePass collects, uses and protects personal information submitted through our website, contact form and counselling services.` | P1 | S |
| D3 | Correct H1/H2 hierarchy | ⛔ Pending | One H1 at `index.html:195`; hero paragraph is `<h2>` at `196`; section title "Home" at `209`; six service titles are `<h6>` at `323, 345, 377, 400, 431, 458`; three footer headings are `<h4>` at `747, 775, 809`; privacy subheads are `<p><strong>` (≈204–331) | H1 is a slogan with no brand/service/location; H2→H6 skip is a clear structural defect; footer jumps H2→H4; privacy sections are not headings | Homepage: H1 → `Exam Coaching, Career Guidance &amp; Mentoring in Mangalore`; keep the slogan as `<p class="hero-tagline">`. Change `index.html:196` to `<p>`. Change "Home" to "Our Approach" or "Why Students Struggle". Change the six `<h6>` to `<h3>`. Change footer `<h4>` to `<h3>`. Convert privacy subheads to `<h2 class="policy-heading">` / `<h3>`. Update CSS selectors `.item h6` (286, 332, 460) and `.footer .footer-top h4` (891, 903) | P1 | M |
| D4 | Image alt text | 🟡 Partial | 17 `<img>` tags; 9 rendered. All have `alt`, but values are `Logo`, `Icon image`, `BranchSelector image` and five identical `Testimonial image` (`index.html:576, 589, 602, 615, 628`) | Alt text is present but generic; no descriptive value for image search or accessibility | Use `alt="Anish U, SurePass student"`, `alt="Bhavith B Shetty, SurePass student"`, etc. Use `alt=""` for purely decorative images. Keep the logo alt as `The SurePass`. Add `width`/`height` at the same time (see F1) | P1 | M |
| D5 | Page slugs where justified | 🟡 Partial | `/privacy-policy` is a clean slug and `/privacy-policy.html` 308s to it. There are no `/about`, `/services/*` or `/contact` pages. Canonical points to `/about`, which is a homepage duplicate | The only real content page has a correct slug; the rest of the intended architecture does not exist | Keep `/privacy-policy`. Build `/about`, `/contact` and `/services/*` pages only with approval; until then, point the homepage canonical at `/` and do not pretend `/about` exists | P1 | L |
| D6 | Map validated keywords to pages; avoid stuffing and duplicate targeting | ⛔ Pending | Title/description/H1 contain no "Mangalore", "coaching", "career guidance" or "assessment". Exact-string search finds multiple brand spellings in `index.html`: `SurePass`, `Sure Pass`, `sure pass`, `The Surepass`, `TheSurePass`, `The SurePass`. All services share `/` | No page-level targeting; one URL carries six commercial intents; brand variants compete | Implement the map in §4. Put the primary local intent on `/`; give each service its own URL before targeting service terms; use each term naturally in H1/H2/body, not in repeated lists | P1 | M |

---

### 3.5 16 December — Content, internal links, structured data and social metadata

| ID | Requirement | Status | Evidence (file / line) | Actual problem | Exact recommended change | Priority | Effort |
|---|---|---|---|---|---|---|---|
| E1 | Confirm the actual offering and service intent | ✅ Completed (review) | Hero at `index.html:195-203` names coaching, career guidance, psychometric analysis and mentoring. Services at `316-480`: Assessment, Counselling, Coaching, Faculty Connect, Motivational Sessions, Career Guidance Seminars. Address and phone exist in the footer/schema | Offering is identifiable, but it is not consolidated into keyword-led copy | Use the confirmed list in metadata, H1/H2s and Service schema; do not invent services | P1 | — |
| E2 | Resolve brand ambiguity and standardise the name | ⛔ Pending | `"The SurePass"` (title/schema), `"The Surepass"` (`og:site_name`), `"TheSurePass"` (copyright at `index.html:838`, `privacy-policy.html:440`), `"Sure Pass"` / `"sure pass"` (body and testimonial quotes) | Four+ brand spellings create entity ambiguity and dilute brand queries | Choose one public name (recommended: **The SurePass**). Apply it to title, `og:site_name`, schema `name`, footer and body. Keep "Sure Pass" only where it is a natural search variant or inside a verbatim testimonial. Do not rewrite student quotes without approval | P1 | S |
| E3 | Map conversion pages and relevant service queries | ⛔ Pending | Only `/` and `/privacy-policy` exist. Services are anchors (`#service`); the form is at `/#contact`. `/services`, `/contact`, `/about-us` all return the homepage with 200 | There is no crawlable conversion page per service; service queries cannot rank | Create `/about`, `/contact`, `/services/assessment`, `/services/counselling`, `/services/coaching`, `/services/faculty-connect`, `/services/motivational-sessions`, `/services/career-guidance-seminars` (or a smaller approved subset). Each page needs one intent, unique title/description/H1, 400–800 words, internal links and a CTA | P1 | XL |
| E4 | Improve content, internal links and navigation | 🟡 Partial | Nav has only Home, Services, Contact Us, BranchSelector (`index.html:129-190`). No About/Service/Contact pages, no breadcrumbs. 10 `display:none` content blocks require JS. Duplicate `id="work"` at `285` and `516`. Logo is not linked (`117-121`). Footer links are anchor-only | Navigation is thin; core content is hidden behind JS toggles; duplicate IDs make anchors ambiguous | Surface the "Read More" copy by default and use `<details>/<summary>` if progressive disclosure is required. Rename the second `id="work"` to `branch-selector`. Link the logo to `/`. Add About/Services/Contact navigation and breadcrumbs once pages exist | P2 | L |
| E5 | Validate eligible structured data | 🟡 Partial | JSON-LD parses as valid JSON (`index.html:70-98`, duplicated at `privacy-policy.html:70-98`). `logo` → `/images/logo.png` returns HTML 200 and does not exist. PIN `575001` in schema vs `575003` in footer (`index.html:551, 812`). `#9` vs `#7 #8 #9` (`index.html:550`). `Manasa Tower` vs `Manasa Towers` (`privacy-policy.html:330`). No `geo`, hours, `priceRange`, root `telephone`, `Service`, `Review`, `WebSite` or `WebPage` nodes. `sameAs` profiles are unverified | Organisation entity is incomplete and internally inconsistent; the logo reference is broken | Create `/images/logo.png` (512×512). Standardise one NAP string from the verified Google Business Profile (recommend `575003` only if confirmed). Add root `telephone`, `geo`, `openingHoursSpecification`, `priceRange`, city-level `areaServed`. Add `WebSite` + `WebPage` with `@id` references. Add `Service` nodes for the six services. Add `Review` only for genuine, visible testimonials; do not add rating markup without real ratings | P1 | M |
| E6 | Validate social metadata | ⛔ Pending | `index.html:11-16` and `privacy-policy.html:11-16`: no Twitter Card tags; `og:image` points to a missing file; privacy `og:url` is `https://thesurepass.com/` (wrong page); `og:title` is `Failing In Exams is Passé! — SurePass` while `<title>` is `The SurePass`; no `og:image:width`, `og:image:height` or `og:image:alt`; `og:site_name` casing differs | Social previews are inconsistent and the image is broken | Add `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`. Fix per-page `og:url`. Add image dimensions and alt. Align `og:title` with the page title. Use `og:site_name=The SurePass` | P1 | S |
| E7 | Preserve existing functionality | ✅ Completed | No code changes were made; live site matches the repository. Baseline functionality is unchanged | — | Re-test the form, carousels, mobile menu and privacy page after edits; add a regression checklist | P2 | — |
| E8 | Privacy policy content accuracy | ⛔ Pending | `privacy-policy.html:310-316`: heading "Children's Privacy" followed by "We reserve the right to update this Privacy Policy…". Effective date `31 December, 2024` (`197`) | The children's-data section contains policy-update text, which is a substantive trust/legal defect for a student-facing service | Replace with a genuine children's-data statement covering verifiable parental consent and deletion requests; align with India's DPDP Act requirements and have counsel review. Update the effective date | P1 | S |
| E9 | Copyright and brand housekeeping | ⛔ Pending | `index.html:838` and `privacy-policy.html:440`: `Copyright © 2024 TheSurePass` | Stale year (2026) and inconsistent brand spelling | Use the current year at build time or with a tiny JS year updater; standardise to `The SurePass` | P2 | S |

---

### 3.6 17 December — Mobile performance and Core Web Vitals

| ID | Requirement | Status | Evidence (file / size) | Actual problem | Exact recommended change | Priority | Effort |
|---|---|---|---|---|---|---|---|
| F1 | Optimise images | ⛔ Pending | `images/` total ≈4.4 MB. `img3.jpg` 1,481.7 KB (1920×823); `bhavith.png` 421.8 KB (640×640); `img1.jpg` 827.3 KB; `img2.jpg` 756.2 KB; favicon 172.1 KB. 0 of 17 `<img>` tags have `width`/`height`/`srcset`; 0 images use `loading="lazy"`; 0 use `decoding="async"`. Hero is a CSS background `student-cover.jpg` (105.7 KB) at `css/style.css:152` | Massive payload; large layout shifts; late LCP discovery | Resize and convert to WebP/AVIF: `img3` ≤1600 px and ≤180 KB; testimonial portraits to 320×320 and <25 KB each; logo to 400×88 and <20 KB; favicon to 16/32/48/180 px. Add `width`, `height`, `loading="lazy"` (not the hero), `decoding="async"`, `srcset`/`sizes`. Replace the hero CSS background with an `<img>`/`<picture>` plus `fetchpriority="high"`, or preload the background. Remove `background-attachment: fixed` (`472`) | P1 | L |
| F2 | Optimise fonts | ⛔ Pending | `css/style.css:1` uses `@import` for Poppins with 8 weights/styles. 24 `@font-face` rules are returned. "Varela Round" is referenced at `457` and `462` but never loaded | `@import` creates a serial CSS→CSS→font chain; unnecessary weights delay render; a missing font family silently falls back | Remove `@import`. Add `<link rel="preconnect">` for `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin) and one stylesheet link with only the needed weights (e.g. 400, 500, 600, 700). Self-host WOFF2 if possible. Either load Varela Round or replace it with Poppins | P1 | M |
| F3 | Optimise JS/CSS | ⛔ Pending (deferred by decision) | 12 stylesheets (≈888 KB) and 18 `<script>` occurrences (≈560 KB). Four Bootstrap CSS builds (`index.html:31, 39, 49, 57`), three jQuery builds (`27, 482, 665`), three Bootstrap JS bundles (`62, 487, 667`), FA 5 + FA 4.7 (`25, 45`), Ionicons CDN + local (`35, 50`). Lightbox/Waypoints/CounterUp/Easing have no live markup. `js/main.js` also targets `.header`, `.navbar`, `.counter` and `.accordion`, none of which exist | Duplicate frameworks: ≈671 KB Bootstrap CSS, ≈249.6 KB jQuery including Migrate, ≈235 KB Bootstrap JS, ≈182.6 KB icon fonts. Conflicting rules, dead handlers and wasted parse/execute time | Workplan calls for one version of each: keep one Bootstrap 5.3 CSS + bundle, one jQuery 3.6 (or go vanilla), one icon set. Remove unused Lightbox/Waypoints/CounterUp/Easing and the dead `js/main.js` handlers. Move scripts to the end of `<body>` with `defer`. **Note:** the client instruction was "keep libraries, fix SEO only", so this is currently deferred; record it as accepted technical debt and revisit after 19 Dec | P1 | L |
| F4 | Optimise caching | ⛔ Pending | Live static assets: `cache-control: public, max-age=14400, must-revalidate` (4 hours). HTML: `public, max-age=0, must-revalidate`. No hashed filenames | Short cache lifetimes force repeat downloads; no immutable caching for versioned assets | Add content hashes to CSS/JS/image filenames and set `Cache-Control: public, max-age=31536000, immutable` for `/css/*`, `/js/*`, `/images/*`, `/lib/*`. Keep HTML short-lived. Configure at Cloudflare/host | P2 | M |
| F5 | Improve rendering path | 🟡 Partial | Only 1 lazy-loaded element: the Google Maps `<iframe>` (`index.html:679`). No `preconnect`, no `rel="preload"`, no critical CSS. 12 render-blocking stylesheets and 5 external scripts in `<head>`. Global `* { transition: all .2s linear }` (`css/style.css:9`). Fixed backgrounds at `340` and `472` | Render is blocked by CSS/JS; LCP image is discovered late; universal transitions cause unnecessary work | Inline above-the-fold critical CSS, defer the rest, `defer` non-critical JS, preconnect to essential origins, preload the hero image and primary font. Remove the universal transition and scope transitions to interactive elements. Remove fixed backgrounds or limit them to large screens | P1 | M |
| F6 | Measure LCP, CLS and available INP; diagnose slow requests | 🚫 Blocked | PSI API 429 for mobile and desktop on 15 Dec 2026. No Lighthouse installed. No baseline or field data saved in the repo | No measured LCP/CLS/INP; cannot prove improvement | Run PSI UI or local Lighthouse now, save reports, and record LCP/CLS/TBT/INP. Use CrUX field data if available; otherwise label results as lab-only | P1 | M |

---

### 3.7 18 December — QA, responsive, links, forms, security and indexing

| ID | Requirement | Status | Evidence (file / line) | Actual problem | Exact recommended change | Priority | Effort |
|---|---|---|---|---|---|---|---|
| G1 | Re-crawl and check status codes, redirects, duplicates | ✅ Completed | Live matrix in §9; 25 URLs checked on 15 Dec 2026 | Re-crawl is done, but every defect still exists | Re-run this exact matrix after P0/P1 fixes and attach the export | P1 | — |
| G2 | Check responsive layouts | 🟡 Partial | Viewport meta present; breakpoints at 1200/1000/700/575/768 px. But `100vw` at `css/style.css:151, 214, 605, 1051, 1191`; `body { overflow-x: hidden }` at `17-19`; fixed nav (inline) with no `scroll-margin-top`; form inputs `height:40px` with `padding:15px` at `764, 776, 839` and `height:20px` on mobile at `1291, 1303, 1365`; `html { font-size: 50% }` at `1122`; the hamburger and menu state are driven by JS (`index.html:123-128, 874-907`) | Horizontal clipping is masked rather than fixed; fixed header can cover anchor targets; 40 px inputs with 15 px padding leave a 10 px content box; without JS the hamburger never appears and the four-link row overflows instead of collapsing; 100vh is unstable on mobile browsers | Replace `100vw` with `100%`; remove `overflow-x:hidden` after fixing; add `scroll-margin-top: 90px` to sections; use `min-height: 48px; height: auto; padding: 12px 20px` for fields; keep a CSS-first mobile nav (`<details>` or visible baseline) and enhance with JS; use `min-height: 100svh`/`100dvh` instead of `100vh`; test at 320, 360, 390, 430, 768 and 1024 px | P1 | L |
| G3 | Check links | 🟡 Partial | `/booking` → HTTP 404 (linked at `index.html:792`, `privacy-policy.html:393`). `target="_blank"` without `rel` at `index.html:533, 792`. WhatsApp uses `https://wa.me/+918951511111` (`664`). Duplicate back-to-top at `663` and `872`. Duplicate `id="work"` at `285, 516`. Hidden anchors `#textContent*`, `#Content*` require JS. Commented `#team`/`#faq` links are not live | One broken conversion link; unsafe new-tab links; duplicate elements and IDs; anchor navigation fails without JS | Replace `/booking` with a verified 200 URL (or remove the link). Add `rel="noopener noreferrer"` to every `target="_blank"`. Use `https://wa.me/918951111111` and test. Remove one back-to-top. Rename the second `id="work"`. Replace hidden anchor toggles with `<details>` or render the content by default | P1 | S |
| G4 | Check forms and auth flows | 🟡 Partial | Form at `index.html:690-737`: 0 `<label>` elements; no `autocomplete`; posts to `https://formsubmit.co/<personal Gmail address>`; reCAPTCHA present; no success/thank-you state. No authentication flows exist. Form was not submitted during the audit | No accessible labels; personal email exposed in source; no conversion confirmation; third-party form endpoint is a privacy/continuity risk | Add `<label for="...">` and `id` to each field; add `autocomplete="name"`, `autocomplete="tel"`, `autocomplete="email"`. Replace the personal Gmail endpoint with a role-based address or a server-side form handler. Add consent text linking to the privacy policy. Add a `/thank-you` page (with `noindex`) and a measurable conversion event. Test submission with the client's approval | P1 | M |
| G5 | Check public security hygiene | 🟡 Partial | No `strict-transport-security`, `content-security-policy` or `x-frame-options`. `access-control-allow-origin: *` on HTML. `x-content-type-options: nosniff` and `referrer-policy: strict-origin-when-cross-origin` present. No `http://` mixed content. `/README.md` and `/lib/*/links.php` source are public | Missing browser hardening; permissive CORS; source/documentation exposure | Add HSTS (`max-age=31536000; includeSubDomains; preload`), `X-Frame-Options: SAMEORIGIN` (or CSP `frame-ancestors 'self'`), `Permissions-Policy`, and a CSP in report-only first. Remove `Access-Control-Allow-Origin: *` for HTML if not required. Block `README.md`, `*.php`, `package-lock.json`, `.git/*` and `.env` at the edge | P1 | M |
| G6 | Validate indexing signals and submit the sitemap in Search Console if authorised | ⛔ Pending / 🚫 Blocked | No `noindex` (good), but canonicals point to `/about`; robots/sitemap are not served; no Google/Bing verification tag; GSC ownership is unverified | Indexing signals are contradictory, and submission cannot proceed without owner access | After P0: verify the property in GSC (DNS or HTML file), submit `/sitemap.xml`, inspect `/` and `/privacy-policy`, and confirm "Alternate page with proper canonical tag" and "Soft 404" reports clear. Add Bing Webmaster if in scope | P1 | M |
| G7 | Check JavaScript runtime health on both pages | ⛔ Pending | `privacy-policy.html:65` loads `js/index.js`. Privacy IDs are only `disclaimer`, `home1`, `nav-menu`; the script requires `toggleBtn`, `textContent`, `toggleBtn1/2`, `textContent1/2`, `togBtn`–`togBtn5`, `Content`–`Content5`, and `date`. `setMinDate()` runs on `window.onload` and calls `document.getElementById('date').setAttribute(...)`; no `#date` exists anywhere | Nine null-reference `addEventListener` calls (three content toggles plus six service toggles) and one `onload` TypeError on the privacy page. `privacy-policy.html:66` also loads reCAPTCHA although there is no form | Split page-specific scripts or guard every lookup (`if (!el) return`). Wrap each toggle in one `DOMContentLoaded` handler. Remove `setMinDate` or add the intended date field. Remove `js/index.js` and reCAPTCHA from the privacy page. Verify zero console errors on both pages | P1 | S |

---

### 3.8 19 December — Final validation and handover

| ID | Requirement | Status | Evidence | Actual problem | Exact recommended action | Priority | Effort |
|---|---|---|---|---|---|---|---|
| H1 | Repeat baseline tests; compare scores | 🚫 Blocked | No baseline artifacts (A1/A2). No code fixes deployed | Nothing to compare | Capture baseline **before** the first fix, then rerun the identical PSI/Lighthouse settings after deployment; store both under `reports/baseline/` and `reports/final/` | P1 | M |
| H2 | Document fixes, unresolved issues and evidence | 🟡 Partial | `SUREPASS_AUDIT.md` (untracked) and this tracker. No before/after screenshots, commit log or deployment reference | Documentation exists, but it is audit-only; no fix evidence | Maintain a changelog with finding ID, commit SHA, deploy URL, screenshot and verification result. Keep unresolved items with owner and next action | P2 | M |
| H3 | Submit final report, commit/deployment references and approval status | ⛔ Pending | `git status`: on `Thabsheera-dev`, `SUREPASS_AUDIT.md` and `package-lock.json` untracked; no code commits on the branch; no deployment record; no sign-off | Nothing has been committed or deployed; the workplan handover cannot be completed | Commit the audit/tracker and each fix to `Thabsheera-dev`; push; open a PR to `main`; record commit SHAs, deploy timestamp and approver. Do not merge without review | P1 | S |

---

### 3.9 Blog and content publishing

| ID | Requirement | Status | Evidence | Actual problem | Exact recommended action | Priority | Effort |
|---|---|---|---|---|---|---|---|
| I1 | Verify blog navigation and CMS; do not build a new blog without approval | ✅ Completed | No `blog/`, `post/`, `article/`, `cms/` or `admin/` files in the repo. No CMS or `package.json`. `/blog` returns the homepage with 200. Navigation links to `https://www.branchselector.com/blog`, which returns 200. Sitemap contains only `/` and `/privacy-policy` | There is no on-domain blog or CMS; the only blog is on the sibling domain | Record as verified. Do not build a blog. If a blog is later approved, use the page 12 per-article checklist | P2 | — |
| I2 | Publish two approved articles per eligible site | ➖ N/A | Workplan page 13: "Ananth Prabhu and SurePass: no dedicated blog found in inspected navigation; no new blog development assigned." | Not applicable to this site | No action. Do not publish SurePass articles on `branchselector.com` without approval | — | — |

---

### 3.10 Acceptance targets

| ID | Acceptance target | Status | Evidence | Current result | Required to pass |
|---|---|---|---|---|---|
| J1 | Lighthouse SEO 90+ and performance 90+ where feasible; record baseline and final | 🚫 Blocked | No Lighthouse/PSI run saved; PSI API quota 429 | Unknown; no score | Capture baseline and final with identical settings; record the actual scores, not a guarantee |
| J2 | Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (field, p75) | 🚫 Blocked | No CrUX/PSI field data retrieved; no lab report | Unknown | Record field data if available; otherwise label lab LCP/CLS/TBT separately and state that INP requires field data |
| J3 | No unintended noindex, broken canonical, broken key links or critical regression; validate sitemap and eligible structured data | ❌ Failed | Canonicals → `/about` on both pages; `/robots.txt` and `/sitemap.xml` return HTML; `/booking` → 404; schema `logo` → 404; no noindex (the only passing part) | Fails canonical, sitemap, key-link and schema-logo checks | Complete P0 + schema/logo + `/booking` fixes, then re-run the checklist |

---

## 4. Proposed keyword map (hypotheses — validate before use)

No keyword tool data or Search Console access was available. The terms below are **hypotheses based on the confirmed service offering and location**, not validated volumes. Do not put a volume or difficulty in a client report until it is sourced.

### 4.1 Existing URLs

| URL | Current title | Proposed primary keyword | Proposed secondary keywords | Intent | Current targeting | Action |
|---|---|---|---|---|---|---|
| `/` | The SurePass | SurePass Mangalore / exam coaching Mangalore | career guidance Mangalore, career counselling Mangalore, psychometric assessment Mangalore, student mentoring Mangalore | Local commercial | ⛔ Missing (title/H1/description are brand-only) | Rewrite title, description, H1 and hero copy; keep one local intent on the homepage |
| `/privacy-policy` | The SurePass | The SurePass privacy policy | data protection, contact form privacy | Informational / trust | 🟡 Partial (unique URL, duplicate metadata) | Unique title/description only; not a keyword-growth page |
| `/about` (does not exist) | — | about SurePass Mangalore | founders, faculty, credentials | Navigational / trust | ⛔ Missing; canonical wrongly points here | Build the page or remove the canonical reference |
| `/services` (does not exist) | — | SurePass services Mangalore | coaching, counselling, assessment | Commercial | ⛔ Missing; returns homepage 200 | Create a services hub only after individual service pages are approved |
| `/contact` (does not exist) | — | contact SurePass Mangalore / book career counselling Mangalore | phone, address, appointment | Transactional | ⛔ Missing; form lives at `/#contact` | Create `/contact` or keep `/#contact` and link to it consistently |

### 4.2 Proposed service URLs (only if the client approves new pages)

| Proposed URL | Primary keyword | Secondary keywords | Intent | Notes |
|---|---|---|---|---|
| `/services/assessment` | psychometric assessment Mangalore | career aptitude test Mangalore, student assessment | Commercial | Currently an `<h6>` card on `/` |
| `/services/counselling` | career counselling Mangalore | student counselling Mangalore, exam failure counselling | Commercial | Avoid competing with the homepage for "career guidance" |
| `/services/coaching` | exam coaching Mangalore | coaching for failed students, repeat exam coaching | Commercial | Strongest link to the "Failing In Exams is Passé" positioning |
| `/services/faculty-connect` | faculty connect Mangalore | tutor support, expert faculty | Commercial | Lower search demand; validate first |
| `/services/motivational-sessions` | motivational sessions for students Mangalore | student motivation, exam confidence | Commercial | Validate demand before building |
| `/services/career-guidance-seminars` | career guidance seminar Mangalore | school career guidance programme | Commercial | Good B2B/school-intent page |

### 4.3 Brand and cannibalisation notes

- **Brand variants:** exact-string search of the homepage finds `SurePass`, `Sure Pass`, `sure pass`, `The Surepass`, `TheSurePass` and `The SurePass`. Standardise to **The SurePass** in metadata, schema, footer and headings. Keep "Sure Pass" only as a natural body variant or inside a verbatim testimonial.
- **Cannibalisation risk:** "coaching", "counselling", "career guidance", "assessment" and "mentoring" all currently live on `/`. Once service pages exist, the homepage must target the brand + local umbrella term, and each service page must own one specific term. Do not repeat the same H1/title pattern across pages.
- **Off-domain blog:** `branchselector.com/blog` is a separate domain. Do not try to rank SurePass service pages for "branch selector" terms. Link out with a clear anchor and keep the topical separation.
- **Search intent:** the homepage is commercial/local; privacy is informational; service pages are commercial; a future thank-you page is transactional and should be `noindex`.

---

## 5. Exact change list

### 5.1 P0 technical changes

**1. Root `robots.txt` (new file at repository root)**

```text
User-agent: *
Allow: /

Sitemap: https://thesurepass.com/sitemap.xml
```

Remove the `Public/` copy or make `Public/` the actual publish directory. Do not leave two unsynchronised copies. Verify `Content-Type: text/plain`.

**2. Root `sitemap.xml` (new file at repository root)**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://thesurepass.com/</loc>
    <lastmod>2026-12-15</lastmod>
  </url>
  <url>
    <loc>https://thesurepass.com/privacy-policy</loc>
    <lastmod>2026-12-15</lastmod>
  </url>
</urlset>
```

Add new canonical URLs as pages are approved. Drop `<priority>` and `<changefreq>`; they add no value. Update `lastmod` only when the page actually changes.

**3. Canonicals**

`index.html:53`:

```html
<link rel="canonical" href="https://thesurepass.com/" />
```

`privacy-policy.html:53`:

```html
<link rel="canonical" href="https://thesurepass.com/privacy-policy" />
```

**4. Real 404 handling**

- Create root `404.html` with helpful navigation and a link to `/`.
- Configure the host to return HTTP 404 for unknown paths. The repository contains no host config (`_redirects`, `.htaccess`, `netlify.toml`, `vercel.json`, `wrangler.toml`), so this must be added under version control.
- If a catch-all rewrite currently exists, remove it or exclude static assets. Missing images must return 404, not HTML.
- 301 `/about` and `/about/` to `/` unless a genuine `/about` page is built.

**5. Missing assets**

- Create `images/surepass-og-image.jpg` at 1200×630.
- Create `images/apple-touch-icon.png` at 180×180.
- Create `images/logo.png` at 512×512 (used by schema).
- Keep `images/sp-favicon.ico` for legacy, but add PNG favicons and a `site.webmanifest`.

### 5.2 On-page head block (homepage)

```html
<title>SurePass Mangalore | Coaching, Career Guidance &amp; Mentoring</title>
<meta name="description" content="SurePass in Mangalore offers exam coaching, career counselling, psychometric assessment and mentoring for students from LKG to PhD. Book a session today." />
<link rel="canonical" href="https://thesurepass.com/" />

<meta property="og:title" content="SurePass Mangalore | Coaching, Career Guidance &amp; Mentoring" />
<meta property="og:description" content="Exam coaching, career counselling, psychometric assessment and mentoring in Mangalore." />
<meta property="og:url" content="https://thesurepass.com/" />
<meta property="og:site_name" content="The SurePass" />
<meta property="og:image" content="https://thesurepass.com/images/surepass-og-image.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="SurePass coaching and career guidance in Mangalore" />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="SurePass Mangalore | Coaching, Career Guidance &amp; Mentoring" />
<meta name="twitter:description" content="Exam coaching, career counselling, psychometric assessment and mentoring in Mangalore." />
<meta name="twitter:image" content="https://thesurepass.com/images/surepass-og-image.jpg" />

<meta name="theme-color" content="#499143" />
```

For `privacy-policy.html`, use a unique title/description, set `og:url` to `https://thesurepass.com/privacy-policy`, and do not reuse the homepage marketing description.

### 5.3 Headings and landmarks

| File / line | Change |
|---|---|
| `index.html:195` | H1 → `Exam Coaching, Career Guidance &amp; Mentoring in Mangalore`; move the slogan into a `<p class="hero-tagline">` |
| `index.html:196` | `<h2>` → `<p>` (or `<p class="hero-lead">`) |
| `index.html:209` | "Home" → "Our Approach" or "Why Students Struggle" |
| `index.html:323, 345, 377, 400, 431, 458` | `<h6>` → `<h3>` |
| `index.html:747, 775, 809` and `privacy-policy.html:348, 376, 411` | Footer `<h4>` → `<h3>` |
| `privacy-policy.html` ≈204–331 | `<strong><p style="text-decoration: underline…">` subheads → `<h2 class="policy-heading">` (or H3 under the H1 section structure) |
| `css/style.css:286, 332, 460` | `.item h6` → `.item h3` |
| `css/style.css:891, 903` | `.footer .footer-top h4` → `.footer .footer-top h3` |
| Both pages | Wrap the main content in `<main>`; wrap the footer block in `<footer>`; wrap the nav in `<header>`; add a skip link |

### 5.4 Accessibility and mobile menu

Replace the clickable `<div class="menu-icon">` (`index.html:123-128`, `privacy-policy.html:122-127`) with:

```html
<button
  type="button"
  class="menu-toggle"
  aria-label="Open menu"
  aria-controls="nav-menu"
  aria-expanded="false"
>
  <i class="fas fa-bars" aria-hidden="true"></i>
</button>
```

Requirements:

- Toggle `aria-expanded` in JS.
- Close the menu on link click, Escape and outside click.
- Use a CSS class rather than inline styles.
- Keep a CSS-first fallback so navigation works without JavaScript.
- Add `:focus-visible { outline: 3px solid #0b5fff; outline-offset: 2px; }` and stop removing outlines without a replacement (`css/style.css:57, 71, 768, 780, 802, 817, 843`).
- Darken the brand green for white text. Calculated contrast: white on `#499143` = **3.88:1** (fails 4.5:1 for normal text); white on `#3a7a36` = **5.23:1**; white on `#2f6b2b` = **6.44:1**. Use `#3a7a36` or darker for nav/footer text, or use dark text on the green.
- Add `@media (prefers-reduced-motion: reduce)` to disable the wave animation and carousel autoplay.

### 5.5 Forms

For each field in `index.html:690-737`:

```html
<label for="name">Name</label>
<input id="name" name="name" type="text" autocomplete="name" required />

<label for="phone">Contact number</label>
<input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="10" pattern="[0-9]{10}" required />

<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email" required />

<label for="message">Your message</label>
<textarea id="message" name="message" required></textarea>
```

Also:

- Replace the personal Gmail form endpoint with a role-based address or a server-side handler.
- Add consent text: "By submitting this form you agree to our [Privacy Policy](/privacy-policy)."
- Add a `/thank-you` confirmation page with `<meta name="robots" content="noindex">`.
- Keep reCAPTCHA, but load it only when the form is focused if possible.
- Remove reCAPTCHA from `privacy-policy.html:66`.

### 5.6 Schema

Replace the single duplicated block with an `@id`-linked graph. Example structure (fill in real coordinates/hours from the verified Google Business Profile — do not invent them):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],
      "@id": "https://thesurepass.com/#organization",
      "name": "The SurePass",
      "url": "https://thesurepass.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://thesurepass.com/images/logo.png",
        "width": 512,
        "height": 512
      },
      "image": "https://thesurepass.com/images/surepass-og-image.jpg",
      "telephone": "+91-8951511111",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Manasa Tower, #9, II Floor, PVS Junction",
        "addressLocality": "Mangaluru",
        "addressRegion": "Karnataka",
        "postalCode": "575003",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "REPLACE_WITH_VERIFIED_LATITUDE",
        "longitude": "REPLACE_WITH_VERIFIED_LONGITUDE"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "REPLACE",
          "closes": "REPLACE"
        }
      ],
      "priceRange": "REPLACE_WITH_VERIFIED_RANGE",
      "areaServed": { "@type": "City", "name": "Mangaluru" },
      "sameAs": [
        "https://www.facebook.com/VERIFY_HANDLE",
        "https://www.instagram.com/VERIFY_HANDLE",
        "https://www.linkedin.com/company/VERIFY_HANDLE"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://thesurepass.com/#website",
      "url": "https://thesurepass.com/",
      "name": "The SurePass",
      "publisher": { "@id": "https://thesurepass.com/#organization" }
    },
    {
      "@type": "WebPage",
      "@id": "https://thesurepass.com/#webpage",
      "url": "https://thesurepass.com/",
      "name": "SurePass Mangalore | Coaching, Career Guidance & Mentoring",
      "isPartOf": { "@id": "https://thesurepass.com/#website" },
      "about": { "@id": "https://thesurepass.com/#organization" }
    }
  ]
}
```

Add `Service` nodes for the six services with `provider` referencing `#organization`, and `areaServed` set to Mangaluru. Add `Review` only for genuine, visible testimonials; do not add `AggregateRating` without verifiable ratings.

### 5.7 NAP standardisation

Choose one verified NAP string and use it in the footer, contact block, privacy page, schema and Google Business Profile. Current conflicts:

| Field | Values found |
|---|---|
| Postal code | `575001` (schema) vs `575003` (footer and privacy contact) |
| Suite | `#9` vs `#7 #8 #9` |
| Building | `Manasa Tower` vs `Manasa Towers` |
| Street | `PVS Junction` vs `MG Road` (privacy only) |

Recommended default pending client confirmation: use the exact string from the verified Google Business Profile. If `575003` is correct, update the schema; if `575001` is correct, update the footers. Do not guess.

### 5.8 Performance

**Images**

```html
<!-- testimonial example -->
<img
  src="images/bhavith-320.webp"
  srcset="images/bhavith-320.webp 320w, images/bhavith-640.webp 640w"
  sizes="(max-width: 768px) 160px, 240px"
  width="320"
  height="320"
  loading="lazy"
  decoding="async"
  alt="Bhavith B Shetty, SurePass student"
/>
```

- Convert `img3.jpg` (1,481.7 KB) to WebP at ≤1600 px; target ≤180 KB.
- Resize testimonials: `bhavith.png` 421.8 KB, `manav.png` 154.2 KB, `poorvi.jpeg` 143.7 KB, `saanvi.jpeg` 58.9 KB → ≤320 px and <25 KB each.
- Resize the logo (`827×181`, 78.7 KB) to 400×88 and the favicon (`256×256`, 172.1 KB) to 16/32/48/180 px.
- Remove unused images: `img1.jpg` (827.3 KB), `img2.jpg` (756.2 KB), `bgimg.jpg` (39.3 KB), `faq.jpg` (67.4 KB), `norton.svg`, `BranchSelector.png`, `image.png`.
- Add `width`/`height` to every rendered image.
- Add `loading="lazy"` and `decoding="async"` to all images except the hero/LCP image.
- Make the hero a real `<img>` with `fetchpriority="high"` or preload the CSS background.

**Fonts**

Remove `css/style.css:1` and add:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

Either load Varela Round or replace the two `font-family: "Varela Round"` declarations (`css/style.css:457, 462`) with Poppins.

**CSS/JS (workplan target; currently deferred by client instruction)**

- Keep one Bootstrap build; remove 4.1.3, 4.5.3 and the local 4.2.1 duplicate.
- Keep one jQuery 3.6 build; remove 3.5.1-slim, local 3.2.1 and Migrate.
- Keep one Bootstrap JS bundle; remove the other two.
- Keep one icon family; remove FA 4.7 or FA 5, and one Ionicons copy.
- Remove Lightbox, Waypoints, CounterUp and Easing if no markup uses them.
- Move scripts to the end of `<body>` with `defer`.
- Record this as accepted debt if the "keep libraries" instruction stands.

**Rendering**

- Inline critical above-the-fold CSS; defer the rest.
- Add `preconnect` for `cdnjs.cloudflare.com`, `cdn.jsdelivr.net`, Google Fonts and Maps/reCAPTCHA if those remain.
- Preload the hero image and primary font.
- Remove `* { transition: all .2s linear }` (`css/style.css:9`); scope transitions to links/buttons.
- Remove `background-attachment: fixed` (`css/style.css:472`; `340` is in an unused block).
- Replace `width: 100vw` with `100%` (`css/style.css:151, 214, 605, 1051, 1191`).
- Replace `100vh` with `100svh`/`100dvh` (`css/style.css:150`).
- Add `scroll-margin-top: 90px` to anchored sections.

**Caching**

- Hash filenames, then set `Cache-Control: public, max-age=31536000, immutable` for CSS/JS/images/fonts.
- Keep HTML `max-age=0, must-revalidate`.
- Verify at Cloudflare that `/robots.txt` and `/sitemap.xml` are not served as cached HTML.

### 5.9 Security headers

Add at the host/edge (Cloudflare Transform Rules, `_headers`, or equivalent):

```text
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
X-Frame-Options: SAMEORIGIN
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Start CSP in report-only because the site loads many third-party origins (cdnjs, jsDelivr, StackPath, Google Fonts, Google Maps, reCAPTCHA, FormSubmit). Tighten after the duplicate libraries are removed.

Block public access to `README.md`, `*.php`, `package-lock.json`, `package.json`, `.git/*` and `.env`; return 404.

### 5.10 Privacy page fixes

- Remove `js/index.js` from `privacy-policy.html:65` (or guard every lookup).
- Remove `https://www.google.com/recaptcha/api.js` from `privacy-policy.html:66` (no form on that page).
- Fix the "Children's Privacy" section (`privacy-policy.html:310-316`).
- Update the effective date if the policy changes.
- Move the menu `<script>` from after `</body>` (`476-509`) inside `<body>`.
- Unique title, description, canonical and `og:url`.

---

## 6. Prioritised remediation plan

### P0 — blocking indexing (do first; the 14 Dec deadline has passed)

| Order | ID | Fix | Depends on | Effort |
|---:|---|---|---|---|
| 0 | H1 | Capture the Lighthouse/PSI baseline now. If PSI remains quota-blocked, run local Lighthouse; if that is impossible, record the blocker and proceed with P0 rather than delaying indexing fixes | PSI quota or local Lighthouse | M |
| 1 | C1 / C6 | Remove the catch-all rewrite; add real 404/410 handling and `404.html`; exclude assets | Host access | M |
| 2 | C2 | Publish root `robots.txt` as `text/plain` | Host access | S |
| 3 | C3 | Publish root `sitemap.xml` as `application/xml` | Host access | S |
| 4 | C4 | Correct both canonical tags | None | S |
| 5 | C8 / C5 | 301 `/about` and `/about/` to `/`, or build a real about page | Decision on about page | S |
| 6 | A9 | Obtain written approval for the P0 changes | Client | S |

**Verification after P0:** `/robots.txt` → `200 text/plain`; `/sitemap.xml` → `200 application/xml`; `/no-such-page` → `404`; `/images/logo.png` → `404` until created; `/about` → `301` or real page; both pages' canonical tags resolve to 200 canonical URLs.

### P1 — high impact (complete within 24–48 hours)

| Order | ID | Fix | Impact |
|---:|---|---|---|
| 7 | D1 / D2 | Unique titles and descriptions | SERP relevance and CTR |
| 8 | E6 | Complete OG/Twitter metadata and create the OG image | Social previews and entity consistency |
| 9 | E5 | Fix schema logo, NAP, `@id` graph, `WebSite`/`WebPage`/`Service` | Rich results and local trust |
| 10 | G7 | Fix privacy-page JS errors | Stability and crawl quality |
| 11 | G3 | Fix `/booking` 404, `rel="noopener"`, duplicate IDs/links | Conversion and link equity |
| 12 | D3 | Fix heading hierarchy and landmarks | On-page semantics and accessibility |
| 13 | D4 | Descriptive alt text and image dimensions | Image search and CLS |
| 14 | F1 | Compress/resize images and add lazy loading | LCP and payload |
| 15 | F2 / F5 | Fix font loading and rendering path | LCP and render blocking |
| 16 | G5 | Add security headers and block exposures | Trust and hardening |
| 17 | G6 | Verify GSC and submit the sitemap | Indexing visibility |

### P2 — before 19 December if capacity allows

- E2 brand standardisation.
- E3 create service/about/contact pages (large; may need to defer).
- E4 internal links, breadcrumbs, surface hidden content.
- E8 privacy children's-data section.
- E9 copyright year.
- F3 duplicate library cleanup (currently deferred by client instruction).
- F4 hashed filenames and long-lived caching.
- G2 responsive fixes (100vw, inputs, fixed nav, CSS-first menu).
- G4 form labels, autocomplete, role-based endpoint, consent, thank-you page.
- H2 changelog with commit/deploy evidence.

### P3 — after the 19 December deadline

- A1 WebSec export and A2 baseline reports if still missing.
- A6/A7/A8 full keyword research and register fields.
- D5 new page architecture and slugs.
- E3 large content build-out.
- Full accessibility audit and contrast pass.
- Library consolidation and build pipeline.

---

## 7. Deferred items and decisions needed

| Item | Status | Reason | Owner / next action |
|---|---|---|---|
| Duplicate Bootstrap/jQuery/icon cleanup | Deferred by client instruction ("Keep libraries, fix SEO only") | Avoid a large diff during the SEO sprint | Record as accepted debt; revisit after 19 Dec. Consequence: ≈1.3 MB of duplicate CSS/JS/icons remains, so a 90+ performance score is unlikely |
| Real 404/redirect configuration | Blocked | The host rewrite/Cloudflare config is not in the repository and no host access was provided | Client/host must confirm where the site is served and who can change rewrite rules |
| Search Console submission | Blocked | Ownership/authorization unverified | Client to confirm GSC access; then verify and submit |
| PageSpeed/Lighthouse baseline | Blocked | PSI API quota 429; Lighthouse not installed | Run PSI UI or local Lighthouse; store reports |
| Visual viewport testing | Not performed | No browser automation tooling installed | Test manually at 320–1440 px after CSS fixes |
| Contact form submission | Not tested | Submitting would send a real email to a personal inbox | Test only with client approval and a test mailbox |
| Social profile ownership | Unverified | `sameAs` handles could belong to another entity | Client to confirm each profile before keeping it in schema |
| Blog development | Not assigned | Workplan explicitly excludes SurePass | No action |
| Keyword volumes/difficulty | Not sourced | No keyword tool or GSC access | Validate the §4 hypotheses before quoting numbers |

---

## 8. What was verified and what was not

### 8.1 Verified by direct inspection

- Repository contents and absence of a build system/CMS (`package-lock.json` is empty; no `package.json`).
- All head metadata, headings, images, links, forms and JSON-LD in both HTML pages.
- CSS selectors and responsive rules.
- JavaScript selectors and null-reference paths.
- Local asset inventory and file sizes.
- Live HTTP status codes, content types, redirects, canonical behaviour, cache headers and selected security headers.
- Absence of `robots.txt`/`sitemap.xml` at the web root.
- Soft-404 behaviour across multiple invented paths.
- External link status for `/booking`, `/blog`, WhatsApp and the three `sameAs` profiles.

### 8.2 Not verified

- Lighthouse/PageSpeed scores (quota exhausted; no saved baseline).
- CrUX field data and real-user INP.
- Google Search Console coverage, canonical selection and indexing status.
- Keyword search volumes and difficulty.
- Visual rendering at specific viewport widths.
- Form delivery, spam behaviour and reCAPTCHA result.
- Ownership of the social profiles in `sameAs`.
- Hosting control panel / Cloudflare rule configuration.
- Whether `/about` was ever intended as a real page.

---

## 9. Live verification log (15 December 2026)

| URL | Status | Content-Type / Location | Observation |
|---|---:|---|---|
| `https://thesurepass.com/` | 200 | `text/html; charset=utf-8` | 38,265 bytes; title `The SurePass`; H1 `Failing In Exams is Passé!` |
| `http://thesurepass.com/` | 301 | `https://thesurepass.com/` | HTTP→HTTPS redirect works |
| `https://www.thesurepass.com/` | 301 | `https://thesurepass.com/` | www→apex redirect works |
| `https://thesurepass.com/index.html` | 308 | `/` | Clean-URL redirect works |
| `https://thesurepass.com/about` | 200 | `text/html` | Homepage duplicate, 38,265 bytes |
| `https://thesurepass.com/about/` | 200 | `text/html` | Second homepage duplicate |
| `https://thesurepass.com/about-us` | 200 | `text/html` | Soft 404 (homepage) |
| `https://thesurepass.com/services` | 200 | `text/html` | Soft 404 (homepage) |
| `https://thesurepass.com/contact` | 200 | `text/html` | Soft 404 (homepage) |
| `https://thesurepass.com/blog` | 200 | `text/html` | Soft 404 (homepage); no on-domain blog |
| `https://thesurepass.com/no-such-page-abc123` | 200 | `text/html` | Soft 404 (homepage) |
| `https://thesurepass.com/privacy-policy` | 200 | `text/html` | 19,500 bytes; H1 `Privacy Policy` |
| `https://thesurepass.com/privacy-policy.html` | 308 | `/privacy-policy` | Clean-URL redirect works |
| `https://thesurepass.com/privacy-policy/` | 308 | `/privacy-policy` | Trailing-slash redirect works |
| `https://thesurepass.com/robots.txt` | 200 | `text/html` | Returns homepage HTML; cache `max-age=14400` |
| `https://thesurepass.com/sitemap.xml` | 200 | `text/html` | Returns homepage HTML; body starts `<!DOCTYPE html>` |
| `https://thesurepass.com/images/surepass-og-image.jpg` | 200 | `text/html` | File missing; catch-all |
| `https://thesurepass.com/images/apple-touch-icon.png` | 200 | `text/html` | File missing; catch-all |
| `https://thesurepass.com/images/logo.png` | 200 | `text/html` | File missing; catch-all |
| `https://thesurepass.com/README.md` | 200 | `text/markdown; charset=utf-8` | Public repository documentation |
| `https://thesurepass.com/lib/lightbox/links.php` | 200 | `application/x-httpd-php` | PHP source exposed (path array only) |
| `https://thesurepass.com/lib/waypoints/links.php` | 200 | `application/x-httpd-php` | PHP source exposed (path array only) |
| `https://thesurepass.com/.env` | 200 | `text/html` | Catch-all; no real file exposed |
| `https://thesurepass.com/.git/config` | 200 | `text/html` | Catch-all; no real file exposed |
| `https://www.branchselector.com/booking` | 404 | — | Broken conversion link used on both pages |
| `https://www.branchselector.com/blog` | 200 | — | External blog link is valid |

### 8.3 Headers observed on HTML

- `server: cloudflare`
- `alt-svc: h3=":443"; ma=86400`
- `content-encoding: br`
- `cache-control: public, max-age=0, must-revalidate`
- `referrer-policy: strict-origin-when-cross-origin`
- `x-content-type-options: nosniff`
- `access-control-allow-origin: *`
- **Missing:** `strict-transport-security`, `content-security-policy`, `x-frame-options`, `permissions-policy`

### 8.4 PageSpeed Insights attempt

- Mobile: HTTP `429` — "Quota exceeded for quota metric 'Queries' and limit 'Queries per day'".
- Desktop: same `429`.
- No Lighthouse binary installed; no reports saved.

---

## 10. Sign-off checklist

- [ ] P0: real 404 handling verified with HTTP status codes.
- [ ] P0: `/robots.txt` returns `200 text/plain` with a sitemap reference.
- [ ] P0: `/sitemap.xml` returns `200 application/xml` and contains canonical URLs.
- [ ] P0: homepage canonical is `/`; privacy canonical is `/privacy-policy`.
- [ ] P0: `/about` is redirected or rebuilt; no duplicate homepage URL.
- [ ] P1: unique title and description on every indexable page.
- [ ] P1: OG image, Apple icon and schema logo exist and return image content types.
- [ ] P1: schema validates; NAP is consistent; `logo` is a real image.
- [ ] P1: privacy page has zero console errors; no reCAPTCHA on a page without a form.
- [ ] P1: `/booking` link returns 200 or is removed.
- [ ] P1: images compressed, dimensions set, lazy loading added.
- [ ] P1: fonts no longer use `@import`; only needed weights load.
- [ ] P1: security headers and exposure blocks are live.
- [ ] P1: GSC verification and sitemap submission completed (if authorized).
- [ ] P2: mobile layout tested at 320–1440 px; no horizontal clipping.
- [ ] P2: form labels, autocomplete, consent and thank-you state implemented.
- [ ] Baseline and final Lighthouse/PSI reports saved and compared.
- [ ] Deployment published and verified. Commit/push is not authorized by the owner at this time.
- [ ] Manager review and sign-off recorded.

**Prepared by:** ____________________  
**Reviewed by:** ____________________  
**Date:** ____________________  
**Approval:** ____________________

---

---

## 11. Current status update — 17 December 2026

### 11.1 Completed locally

- All implementation work listed in `SUREPASS_AUDIT.md` Appendix D is committed on `Thabsheera-dev` and pushed to `origin/Thabsheera-dev`.
- Content previously hidden behind "Read More" toggles is now rendered by default on the homepage; the obsolete `js/index.js` toggle script was removed.
- Removed unused Lightbox, Waypoints and CounterUp assets from both pages; removed unused Easing script and replaced its easing call in `js/main.js`. This fixed the Lighthouse `crawlable-anchors` SEO failure caused by Lightbox injecting an `href`-less close link.
- Copy fixes applied on the homepage: double comma, `assessee` grammar, stale "Now in 2024" wording.
- Top navigation expanded with About and Our Work links on both pages.
- Contact form now includes a Privacy Policy consent notice.
- Responsive copy left-aligned on narrow screens; consent text styled.
- `.htaccess` now adds moderate static-asset cache headers and blocks `reports/`, `docs/`, `.git`, `.env`, Markdown files and PHP source from public access.
- `sitemap.xml` `lastmod` refreshed to 2026-12-17.
- Added `reports/README.md`, `reports/keyword-validation-worksheet.md`, live baseline Lighthouse reports and local fixed-branch Lighthouse reports under `reports/baseline/` and `reports/final/`.
- Local Lighthouse results: homepage desktop 97/100/100/100 (perf/a11y/BP/SEO), homepage mobile 77/100/100/100, `/privacy-policy` mobile 84/100/100/100; live old production baseline was mobile 81/87/69/85 and desktop 89/87/69/85 (lab only).

### 11.2 Still pending (requires production access, external tools or client approval)

| Item | Reason pending | Owner / next action |
|---|---|---|
| Merge/deploy `Thabsheera-dev` to production | Host/Cloudflare/GSC access and deployment authorization not available | Client/host: merge to `main` or deploy branch; then recheck robots, sitemap, 404, `/about/` page, directory redirects, headers and assets live |
| Validate keywords (demand, difficulty, overlap) and finalise keyword-to-page map | Requires keyword tool / Search Console access; worksheet prepared and updated for all new URLs | Client/SEO owner: complete `reports/keyword-validation-worksheet.md` |
| Review new page content (about, contact, services) | Pages built locally from existing SurePass site copy to avoid inventing facts; client should confirm accuracy before launch | Client: review and approve content/canonicals/URL structure |
| Replace personal Gmail `formsubmit.co` endpoint, test live form submission | Thank-you page and `_next` redirect are implemented locally; the destination endpoint still requires a client-approved business inbox/server handler and approval to submit a test form | Client: provide endpoint/consent approval; then implement and test |
| Search Console verification and sitemap submission | Requires property-owner authorization | Client: confirm GSC access; verify and submit `/sitemap.xml` |
| Post-deployment Lighthouse/PSI final comparison and CrUX field data / INP | Lab baseline (old live) and local fixed-branch Lighthouse reports are saved; final production runs and field data need deployed URLs and PSI/CrUX access | Client/SEO owner: run PSI/CrUX and final Lighthouse against production after deployment; save to `reports/final/` |
| Live post-deployment re-crawl and viewport/regression QA | Depends on deployment; local checks were static only | Client/QA: verify live after deployment |
| External schema validation (Rich Results Test) | Requires browser/online validator against deployed URLs | Client/QA: validate after deployment |
| Final report, deployment reference and approval sign-off | Depends on deployment and client review | Client/manager: review and sign off |
| Optional duplicate JS/CSS/icon library cleanup | Deferred by client instruction ("keep libraries, fix SEO only") | Revisit after 19 December if approved |

### 11.3 Added locally in follow-up (17 December 2026)

- Built local `/about/`, `/services/` hub, six service pages (`/services/assessment/`, `/services/counselling/`, `/services/coaching/`, `/services/faculty-connect/`, `/services/motivational-sessions/`, `/services/career-guidance-seminars/`), `/contact/` and a `noindex, follow` `/thank-you/` page.
- New page copy was drafted from existing SurePass homepage/service/promoter copy already in the repository; no new business facts, pricing or guarantees were invented. Content should be reviewed by the client before launch.
- Added unique titles/descriptions, Open Graph/Twitter metadata, canonicals, breadcrumb markup and JSON-LD (`AboutPage`, `CollectionPage` + `ItemList`, `ContactPage`, `WebPage`, `Service`, `BreadcrumbList`) on the new pages.
- Homepage service cards now link to their dedicated service pages; homepage/nav/footer/404 internal links point to the new pages and homepage schema service URLs use the dedicated service URLs.
- Contact forms on `/` and `/contact/` include FormSubmit `_next` (redirect to `/thank-you/`), `_subject` and `_honey` fields, plus existing labels, autocomplete and Privacy Policy consent notice.
- Updated `sitemap.xml` to include `/about/`, `/services/` and all six service pages and `/contact/`; `/thank-you/` and `/privacy-policy` handling left out of/unchanged as appropriate (`/thank-you/` is `noindex`; `/privacy-policy` remains listed).
- Updated `.htaccess`: removed the old `/about` → `/` 301 rule (now a real page) and added a directory trailing-slash 301 rule so `/about` and `/services/...` canonicalise to the slash URLs; file/exposure blocks remain.
- Fixed footer Norton logo distortion (`height: auto`) found by Lighthouse on new pages.
- Local QA: all 13 HTML files parse, JSON-LD parses, no duplicate IDs, local static server returned 200 for every new page/asset and a real 404 for unknown paths; local Lighthouse spot checks (`/about/`, `/services/`, `/contact/`) scored 100 accessibility / 100 best practices / 100 SEO. Secret-pattern scan of site source/reports found no live API keys.
- Updated `reports/keyword-validation-worksheet.md` and `SUREPASS_AUDIT.md` Appendix E to reflect the new URLs and pending content review/validation.

**Blog:** No dedicated SurePass blog exists and no blog work is assigned. Do not publish or build a blog for this domain without approval.

*End of tracker. Local source is committed and pushed on `Thabsheera-dev`; production deployment and external measurement/approval items above remain open.*
