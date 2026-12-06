# Phase 2A Comprehensive Release Readiness Audit

**Repository:** `Tmalone1250/trevor-malone-portfolio-glow`  
**Audit Date:** 2026-12-06  
**Audit Mode:** Strictly read-only (all synthetic tests, clean installs, builds, and browser checks executed in isolated `/tmp/` directories)  
**Target Branch:** `refactor/mission-2028-portfolio` (`00eafa0f159adfcfd7773bf2c1777fdc3c7bc411`)

---

## 1. Executive Summary

The Mission 2028 portfolio modernization (`refactor/mission-2028-portfolio`) successfully replaces the legacy portfolio and Express/Nodemailer backend with a clean static React + TypeScript + Vite application, passing all baseline automated checks (`tsc`, ESLint, 8/8 Vitest tests, `npm audit` with 0 vulnerabilities, and production `vite build`).

However, **production release is NO-GO** due to unresolved mandatory release gates:

1. **CRITICAL — Historical Secret Exposure in Git History (`F-001`):** A `.env` file (3 lines) and `server.js` (43 lines) committed in `fd15012971c96c76d24f14a4bb23cc2703b73686` remain present in Git history across `main`, `origin/main`, `refactor/mission-2028-security-foundation`, and `refactor/mission-2028-portfolio`. History sanitization and explicit owner confirmation of credential revocation/rotation have not yet been executed.
2. **HIGH — Draft Confidentiality Architectural Gap (`F-002`):** `validateAndFilterPublished()` in [publishing.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/publishing.ts#L10-L31) is a **client-side runtime filter**, not a build-time exclusion. Empirical bundle testing proved that any `draft` or `archived` item placed in `src/content/{research,articles,lab}.ts` is bundled in plaintext into the production JavaScript chunk (`dist/assets/*.js`). Currently `HEAD` ships empty arrays (`[]`), so no drafts are leaked today, but the documented build-time exclusion guarantee does not hold.
3. **HIGH — `SafeMarkdown` Backslash Protocol-Relative URL Bypass (`F-003`):** `isSafeUrl()` in [SafeMarkdown.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/common/SafeMarkdown.tsx#L3-L19) accepts `/\evil.com` (and `/\\evil.com`) because it checks `startsWith("/")` before normalizing backslashes, rendering an `<a href="/\evil.com">` link without `rel="noopener noreferrer"` that browsers normalize to `//evil.com`.
4. **MEDIUM — Accessibility Heading Hierarchy (`F-004`):** Seven top-level pages (`/about`, `/projects`, `/research`, `/lab`, `/certifications`, `/articles`, `/contact`) render **no `<h1>` element** because [SectionHeading.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/common/SectionHeading.tsx#L18) hardcodes `<h2>`.
5. **MEDIUM — Security Headers Report-Only & Unverified Remote Prerequisites (`F-005`, `F-006`):** `Content-Security-Policy-Report-Only` in [vercel.json](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/vercel.json#L33-L35) is not yet enforcing, and GitHub/Vercel remote settings remain `UNVERIFIED` locally.

**Phase 2B (Remediation & Sanitization) Assessment:** **GO** — proceed with targeted Phase 2B fixes, history sanitization, and remote verification before any merge to `main` or production deployment.  
**Production Release Assessment:** **NO-GO** until all release blockers (`F-001`–`F-003`, `F-005`, `F-006`) are resolved and re-verified.

---

## 2. Repository Baseline Verification

| Item | Expected | Observed | Status |
| :--- | :--- | :--- | :--- |
| Current Branch | `refactor/mission-2028-portfolio` | `refactor/mission-2028-portfolio` | Verified |
| `HEAD` Commit | `00eafa0f159adfcfd7773bf2c1777fdc3c7bc411` | `00eafa0f159adfcfd7773bf2c1777fdc3c7bc411` | Verified |
| Security Foundation | `ae311f90776b1263b8bee18e95605e563fd98e64` | `ae311f90776b1263b8bee18e95605e563fd98e64` | Verified |
| `main` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | Verified |
| `origin/main` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | Verified |
| Working Tree | Clean | Clean (`git status --porcelain=v1` empty) | Verified |
| Ancestry | `main` -> security foundation -> `HEAD` | Verified via `git merge-base --is-ancestor` (9 commits ahead of `main`) | Verified |
| Aggregate Diff (`main..HEAD`) | N/A | 105 files changed, 6,366 insertions(+), 10,369 deletions(-) | Verified |

**Commit Chain Since `main` (`36a73be`):**
- `93724c1` — `security: remove tracked .env, retire Express contact backend, standardize on npm`
- `76ddbd6` — `chore(security): remediate dependency vulnerabilities, remove unused UI/deps, fix email & lint`
- `ae311f9` — `feat(security): add Vercel security headers, Vitest suite, GitHub Actions CI & Dependabot`
- `e2c2053` — `feat(ui): implement Mission 2028 design system, layout shell, routing & homepage`
- `38a94c4` — `chore(content): curate portfolio to 6 retained projects`
- `e9746b0` — `feat(content): migrate About, experience, capabilities & certifications`
- `a388708` — `feat(projects): add /projects/:slug detail template and schema`
- `2423454` — `feat(research): add research initiatives, article publishing & safe markdown renderer`
- `00eafa0` — `feat(lab): add Network Engineering Home Lab, /lab/:slug, OPSEC template & SafeMarkdown hardening`

No unauthorized commits or unrelated changes were detected.

---

## 3. Application Architecture Findings

- **Entry & Routing:** [src/main.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/main.tsx) mounts [App.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/App.tsx), which defines all 12 explicit routes plus `*` -> `NotFound` inside `<BrowserRouter>` and `<TooltipProvider>`.
- **Layout & Navigation:** [SiteLayout.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/layout/SiteLayout.tsx) wraps [Navbar.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/layout/Navbar.tsx), `<main>`, and [Footer.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/layout/Footer.tsx) in `<MotionConfig reducedMotion="user">`.
- **Content Modules:** Centralized under `src/content/` (`types.ts`, `profile.ts`, `contact.ts`, `disciplines.ts`, `experience.ts`, `skills.ts`, `projects.ts`, `certifications.ts`, `research.ts`, `articles.ts`, `lab.ts`, `publishing.ts`).
- **Dead / Legacy Code Remaining in Repo:**
  - `src/components/sections/` (`AboutSection.tsx`, `CertificationsSection.tsx`, `ContactSection.tsx`, `ProjectsSection.tsx`) — unreferenced by `App.tsx` or active pages.
  - [hero-section-1.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/ui/hero-section-1.tsx) — unreferenced; contains external `ik.imagekit.io` and `images.unsplash.com` URLs.
  - `public/lovable-uploads/` (5 PNGs) and `public/placeholder.svg` — unreferenced by active pages, yet copied verbatim into `dist/` on build.
  - `lovable-tagger` in [package.json](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/package.json#L46) and [vite.config.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/vite.config.ts#L4) — development-only tagger from initial scaffolding.
- **Schema Consistency:** `ProjectItem` (`src/content/types.ts`) uses both `link` and `links?: { live, repo, docs }`, while `LabDetail.tsx` renders `configurationExamples` and `addressingPlan` as plain `<p>` paragraphs instead of `<pre><code>` or `SafeMarkdown`.

---

## 4. Functional Validation Matrix (Browser-Verified)

Executed against a clean production build of `HEAD` served on `http://127.0.0.1:4179` with SPA fallback using headless Google Chrome `158.0.8127.36` via CDP (0 console errors, 0 uncaught exceptions):

| Route | Direct Load & Client Render | Expected Content / Behavior | Observed `<h1>` | Status |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Verified | Hero headline, 4 disciplines, featured projects, contact links | `Building Intelligent Defensive Systems.` | **Pass** |
| `/about` | Verified | Bio, Securitas, ITRenew, capabilities, development focus | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/projects` | Verified | 6 retained projects; domain filters verified in Vitest | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/projects/leno-ai` | Verified | Breadcrumb, tech tags, `https://lenoai.dev`, back link | `Leno AI` | **Pass** |
| `/projects/unknown-slug` | Verified | Renders `NotFound` (`404`) | `Page Not Found` | **Pass** |
| `/research` | Verified | 5 planned initiatives (`R-001`–`R-005`), `Initial Priority`, empty publications state | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/research/network-intelligence-agent` | Verified | `R-001` objectives, questions, authorized scope | `R-001 — Network Intelligence Agent` | **Pass** |
| `/research/unknown-slug` | Verified | Renders `NotFound` (`404`) | `Page Not Found` | **Pass** |
| `/lab` | Verified | 6 categories, topology illustration, honest empty state | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/lab/unknown-slug` | Verified | Renders `NotFound` (`404`) | `Page Not Found` | **Pass** |
| `/certifications` | Verified | Separated registrations, earned, training, prep, future objectives | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/articles` | Verified | 6 categories, `Articles in Preparation` empty state | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/articles/unknown-slug` | Verified | Renders `NotFound` (`404`) | `Page Not Found` | **Pass** |
| `/contact` | Verified | Static `mailto:`, LinkedIn, GitHub, Austin TX; no `<form>` | `null` (starts at `<h2>`) | **Pass (a11y `h1` gap)** |
| `/nonexistent-route` | Verified | Renders `NotFound` (`404`) | `Page Not Found` | **Pass** |

**Project Inventory Confirmed (6 retained, 4 featured):**
1. **Leno AI** (`defensive-ai`, featured)
2. **Snorkel AI — Project Terminus** (`defensive-ai`, featured)
3. **KinetiFi** (`software`, featured)
4. **AceMyInterview** (`software`, featured)
5. **Auto-Tensor** (`software`, non-featured)
6. **Alchemy Guild** (`blockchain-archive`, non-featured)

**Research Initiatives Confirmed (5 planned):** `R-001` (Initial Priority) through `R-005` are all `status: "planned"`.  
**Home Lab Categories Confirmed (6):** Network Fundamentals, Routing & Switching, Network Services, Network Security, Monitoring & Troubleshooting, Infrastructure & Automation; `LAB_EXERCISES` is `[]` (no fabricated labs).

---

## 5. Professional Content & Credential Verification Inventory

| Area | Source | Status & Verification Basis |
| :--- | :--- | :--- |
| Biography & Direction | [profile.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/profile.ts) | Consistent across `/`, `/about`, and `Footer`. Owner-authored. |
| Securitas Employment | [experience.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/experience.ts#L14-L28) | `Corporate Security Officer`, `March 2, 2026 – Present`, `active`. Owner-reported; no confidential client/site details disclosed. |
| ITRenew Background | [experience.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/experience.ts#L30-L43) | `IT Infrastructure Operations (Previous Experience)`. Owner-reported. |
| AI & Software Background | [experience.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/experience.ts#L45-L59) | Consistent with `Leno AI`, `Snorkel AI`, `KinetiFi`, `AceMyInterview`. |
| Contact Channels | [contact.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/contact.ts) | `malonetrevor12@gmail.com`, `linkedin.com/in/trevor-malone-dev`, `github.com/Tmalone1250`, `Austin, TX, USA`. |

### Credential Verification Inventory (`src/content/certifications.ts`)

| Credential | Issuer | Category / Status | Verification Basis |
| :--- | :--- | :--- | :--- |
| Texas Level II Security Officer Registration | State of Texas | `registration-license` / `active` | Owner-reported (no private registration ID exposed) |
| IBM Full Stack Software Developer Certification | Coursera (IBM) | `earned-credential` / `completed` (2024) | Previously recorded in repo; **needs owner confirmation / optional verification URL** |
| IBM AI Developer Certification | Coursera (IBM) | `earned-credential` / `completed` (2025) | Previously recorded in repo; **needs owner confirmation** |
| IBM AI Engineering Professional Certificate | Coursera (IBM) | `earned-credential` / `completed` (2025) | Previously recorded in repo; **needs owner confirmation** |
| DeFi (Decentralized Finance) For Everyone | Coursera (University at Buffalo) | `earned-credential` / `completed` (2025) | Previously recorded in repo; **needs owner confirmation** |
| Web3 Solidity Developer | Metana.io | `earned-credential` / `completed` (2025) | Previously recorded in repo; **needs owner confirmation** |
| CompTIA Network+ Training Course | Jason Dion | `completed-training` / `completed` | Coursework only; explicitly notes exam prep in progress |
| CompTIA Network+ | CompTIA | `current-preparation` / `ongoing-study` | **Not represented as earned** |
| CompTIA Security+ | CompTIA | `future-objective` / `planned` | **Not represented as earned** |
| AWS Solutions Architect – Associate | Amazon Web Services | `future-objective` / `planned` | **Not represented as earned** |

---

## 6. Draft Confidentiality Evidence (Release Blocker)

In `/tmp/phase2a-isolated`, synthetic `published` (positive control), `draft`, and `archived` entries with unique sentinel strings were injected into `src/content/research.ts`, `src/content/articles.ts`, and `src/content/lab.ts`, followed by `npm run build` and an exhaustive search of `dist/`:

| Sentinel | Status | Found in `dist/`? | Asset Path |
| :--- | :--- | :--- | :--- |
| `SENTINEL_RESEARCH_PUBLISHED_CTRL` | `published` | Yes (expected) | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_RESEARCH_DRAFT_SECRET` | `draft` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_RESEARCH_ARCHIVED_SECRET` | `archived` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_ARTICLE_PUBLISHED_CTRL` | `published` | Yes (expected) | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_ARTICLE_DRAFT_SECRET` | `draft` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_ARTICLE_ARCHIVED_SECRET` | `archived` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_LAB_PUBLISHED_CTRL` | `published` | Yes (expected) | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_LAB_DRAFT_SECRET` | `draft` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |
| `SENTINEL_LAB_ARCHIVED_SECRET` | `archived` | **YES (LEAKED)** | `dist/assets/index-B8lFz7Mi.js` |

**Conclusion:** `validateAndFilterPublished()` only prevents UI rendering at runtime; it does **not** exclude drafts from the Vite/Rollup production bundle. Furthermore, any draft committed to `src/content/` on a public GitHub repo is publicly readable in Git regardless of bundling.

---

## 7. `SafeMarkdown` Security & Parser Findings

Tested in `/tmp/phase2a-isolated/src/safemarkdown-audit.test.tsx`:

- **Verified Safe:** Raw HTML (`<script>`, `<img onerror=...>`, `<svg onload=...>`) is rendered as inert text; `javascript:`, `JaVaScRiPt:`, `vbscript:`, `data:`, leading-whitespace, control-character, HTML-entity, and `//evil.com` URLs are blocked for both links and images.
- **Security Defect (`F-003` — HIGH):** `[backslash](/\\evil.com)` and `/\evil.com` pass `isSafeUrl()` because `trimmed.startsWith("/")` is evaluated without checking for `\` as the second character. Modern browsers normalize `/\evil.com` to `//evil.com` (external navigation without `rel="noopener noreferrer"`).
- **Policy / Privacy Gap:** `isSafeUrl()` permits `http:` links and arbitrary external `https://` image URLs (tracking pixel risk; conflicts with `AUTHORING_GUIDE.md` local-media rule).
- **Parser Limitations:** No support for `####` headings (renders as `<p>`), nested formatting (`**[link](...)**` fails to render `<a>`), URLs containing parentheses (`https://example.com/a(b)c` truncates at `)`), ordered lists, italics, escaped markdown (`\*`), or empty table cells (`parseRow` uses `.filter(Boolean)` which shifts columns). Maintaining the custom parser is viable only if `isSafeUrl()` is hardened and limitations are documented; otherwise a vetted library (`react-markdown` + `rehype-sanitize`) is safer long-term.

---

## 8. Application Security & Historical Secret Exposure

- **App Security:** Zero `dangerouslySetInnerHTML`, `eval()`, `new Function()`, `localStorage`, `sessionStorage`, `document.cookie`, `indexedDB`, or `fetch()` calls in `src/`. Retired Express/Cors/Nodemailer/Dotenv backend (`server.js`) is completely absent. `npm audit` and `npm audit --omit=dev` both report `0` vulnerabilities. No source maps are emitted by default (`vite.config.ts`).
- **Historical Exposure (`F-001` — CRITICAL):** Redacted inspection confirms `.env` (3 lines) and `server.js` (43 lines) were added in `fd15012971c96c76d24f14a4bb23cc2703b73686` and deleted from `HEAD` in `93724c12e407642edd0163ee44684ed892a01757`. The `.env` blob remains reachable via `main`, `origin/main`, `refactor/mission-2028-security-foundation`, and `refactor/mission-2028-portfolio`.
- **History Sanitization Readiness:** Before rewriting history (e.g., `git filter-repo --invert-paths --path .env`), owner must: (1) confirm revocation/rotation of the exposed Gmail App Password, (2) create an offline mirror backup/bundle, (3) rewrite all branches (`main`, `refactor/mission-2028-security-foundation`, `refactor/mission-2028-portfolio`), (4) force-push with `--force-with-lease` (requiring temporary branch-protection adjustment if enabled), and (5) invalidate GitHub/Vercel caches if needed.

---

## 9. Security Header & CSP Findings

Configured locally in [vercel.json](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/vercel.json#L8-L38):
- `Strict-Transport-Security`: `max-age=63072000` (strong).
- `X-Content-Type-Options`: `nosniff`, `Referrer-Policy`: `strict-origin-when-cross-origin`, `Permissions-Policy`: `camera=(), microphone=(), geolocation=()`, `X-Frame-Options`: `DENY`.
- `Content-Security-Policy-Report-Only`: Currently **report-only** (not enforcing). `style-src 'self' 'unsafe-inline'` is compatible with Tailwind/inline styles; `img-src` includes unused `https://images.unsplash.com` and `https://ik.imagekit.io` which should be removed.
- **Production Header Verification:** `UNVERIFIED` (not deployed to Vercel in this read-only audit).

---

## 10. CI, Dependency Maintenance & Regression Coverage

- **CI ([ci.yml](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/.github/workflows/ci.yml)):** Triggers on `push`/`pull_request` to `main`, uses `contents: read`, SHA-pinned `actions/checkout` and `actions/setup-node` (Node `22`), runs `npm ci`, `tsc -p tsconfig.app.json --noEmit`, `npm run lint`, `npm test`, `npm run build`, `npm audit --audit-level=high`, and a current-state secret scan.
  - **Gap:** Local environment runs Node `v26.11.1`, whereas CI runs Node `22`. Remote CI execution on `refactor/mission-2028-portfolio` is `UNVERIFIED` until a PR/push targets `main`.
- **Dependabot ([dependabot.yml](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/.github/dependabot.yml)):** Configured weekly for `npm` and `github-actions` (limit 5 PRs each).
- **Regression Coverage Matrix ([src/App.test.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/App.test.tsx)):**
  - Covered (8 tests): `/` hero & 4 disciplines, static contact links & no `<form>`, `/projects` 6 retained + domain filters + no `href="#"`, `/about`/`/research`/`/lab`/`/certifications`/`/articles`/`/contact`/`404`, `/projects/:slug` + `404`, 5 planned research initiatives + empty states, `validateAndFilterPublished` unit checks + basic `SafeMarkdown` XSS, `/lab` 6 categories + empty state + `404`.
  - **Missing / Superficial Coverage:** Mobile menu toggle, `/lab` and `/articles` filter buttons, `LabDetail`/`ArticleDetail`/`ResearchDetail` published-item rendering, `SafeMarkdown` `/\evil.com` & table/code edge cases, and `<h1>` presence per page.

---

## 11. Accessibility, Responsive Design, Performance & SEO

- **Accessibility & Responsive (`390px`, `768px`, `1440px`):**
  - Zero horizontal overflow (`scrollWidth <= innerWidth`) across all tested viewports and routes.
  - All rendered `<img>` elements have `alt` attributes (`imgsNoAlt: 0`).
  - **Defect (`F-004` — MEDIUM):** 7 pages lack an `<h1>` element because `SectionHeading` renders `<h2>`.
  - **Minor Gaps:** No "Skip to main content" link in `SiteLayout.tsx`; no focus/scroll reset on client-side route navigation.
- **Screenshots Captured (outside repository):** Stored in `/home/tmalone1250/.gemini/antigravity-cli/brain/e66944e6-086e-4ca3-8c81-b0f31093e754/scratch/screenshots/` (`home-1440.png`, `home-768.png`, `home-390.png`, `about-1440.png`, `projects-1440.png`, `projects-768.png`, `projects-390.png`, `project-detail-1440.png`, `research-1440.png`, `research-detail-1440.png`, `lab-1440.png`, `certifications-1440.png`, `articles-1440.png`, `contact-1440.png`, `notfound-1440.png`).
- **Performance:** Clean isolated build produces `index-4s46Oi9i.js` (313.74 kB / 96.11 kB gzip) and `index--mshAcuq.css` (37.71 kB / 7.30 kB gzip). Lighthouse scores were not run (not installed); `public/lovable-uploads/` adds unnecessary static files to `dist/`.
- **SEO ([index.html](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/index.html), [robots.txt](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/public/robots.txt)):** Has `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:type`, and `Allow: /` in `robots.txt`. Missing `og:image`, `og:url`, `<link rel="canonical">`, `sitemap.xml`, and per-route document titles.

---

## 12. GitHub & Vercel Prerequisite Status

| Prerequisite | Status | Notes |
| :--- | :--- | :--- |
| GitHub Remote (`origin`) | **Verified** | `git@github.com:Tmalone1250/trevor-malone-portfolio-glow.git` |
| GitHub Visibility, Branch Protection, Collaborators | **UNVERIFIED** | `gh` CLI not installed; remote settings not queried |
| Vercel Project Association, Prod Branch, Env Vars, Domain | **UNVERIFIED** | `vercel` CLI not installed; dashboard settings not queried |

---

## 13. Findings & Prioritized Phase 2B Remediation Backlog

| ID | Severity | Component | Summary | Release Blocker? |
| :--- | :--- | :--- | :--- | :--- |
| **F-001** | **CRITICAL** | Git history (`.env`, `server.js`) | Historical `.env` remains in Git history across all branches. Require credential revocation confirmation + `git filter-repo` sanitization. | **YES** |
| **F-002** | **HIGH** | [publishing.ts](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/content/publishing.ts) | Runtime-only filtering bundles `draft`/`archived` entries into `dist/assets/*.js`. Implement build-time stripping or separate private draft storage outside `src/`. | **YES** |
| **F-003** | **HIGH** | [SafeMarkdown.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/common/SafeMarkdown.tsx#L3-L19) | `isSafeUrl()` allows `/\evil.com` backslash protocol-relative URLs. Normalize/reject `\` in relative paths and restrict `http:` / external images. | **YES** |
| **F-004** | **MEDIUM** | [SectionHeading.tsx](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/src/components/common/SectionHeading.tsx#L18) | 7 top-level pages lack `<h1>`. Support `as="h1" \| "h2"` prop so every page has one `<h1>`. | No (Recommended) |
| **F-005** | **MEDIUM** | [vercel.json](file:///home/tmalone1250/ToshibaDrive/Dev/Portfolio/trevor-malone-portfolio-glow/vercel.json#L33-L35) | CSP is `Report-Only` and `img-src` includes unused Unsplash/ImageKit domains. Verify preview, prune `img-src`, promote to `Content-Security-Policy`. | **YES** |
| **F-006** | **MEDIUM** | GitHub / Vercel | Remote repo visibility, branch protection, CI run on Node 22, and Vercel project link are `UNVERIFIED`. | **YES** |
| **F-007** | **LOW** | Legacy files | Remove unused `src/components/sections/`, `hero-section-1.tsx`, `public/lovable-uploads/`, `lovable-tagger`. | No |
| **F-008** | **LOW** | `SiteLayout.tsx`, `index.html`, `LabDetail.tsx` | Add skip-to-content link, route scroll/focus reset, `og:image`/canonical tags, and `<pre><code>` for `LabDetail` configs. | No |

---

## 14. Owner-Confirmation Checklist

1. **Credential Revocation:** Confirm the Gmail App Password / credentials previously stored in `.env` (`fd150129`) have been revoked and rotated.
2. **History Sanitization Authorization:** Authorize Phase 2B backup + `git filter-repo` rewrite and `--force-with-lease` push to `origin`.
3. **Credential Inventory:** Confirm accuracy and issue years for the 5 earned technical credentials (IBM Full Stack 2024, IBM AI Dev 2025, IBM AI Eng 2025, Buffalo DeFi 2025, Metana Solidity 2025) and whether verification URLs should be added.
4. **GitHub & Vercel Association:** Confirm `Tmalone1250/trevor-malone-portfolio-glow` visibility, branch protection rules on `main`, and Vercel project linkage/domain.

---

## 15. Final GO / NO-GO Summary

- **Phase 2B (Remediation & Sanitization):** **GO**
- **Production Release / Merge to `main`:** **NO-GO** (blocked by `F-001`, `F-002`, `F-003`, `F-005`, `F-006`)
