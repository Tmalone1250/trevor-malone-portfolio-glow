# Phase 2B Corrective Remediation Report

**Phase Identifier:** `Phase 2B`  
**Audit Date:** 2026-12-06  
**Target Repository:** `Tmalone1250/trevor-malone-portfolio-glow`  
**Target Branch:** `dev`  
**Starting Commit:** `ff9a8a9fe682e0807b0d8009211b28c12c5966d7` (`Readiness`)  
**Phase 1F Implementation Commit:** `00eafa0f159adfcfd7773bf2c1777fdc3c7bc411`  
**Prior Documentation Commits:** `02888b48980435c7ed464e7c3f5a3331b3a6a587`, `ff9a8a9fe682e0807b0d8009211b28c12c5966d7`  
**Final Implementation Commit:** `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008`  
**Audit Mode:** Remediation verification (Node 22 + isolated bundle confidentiality + headless Chrome)

---

## 1. Executive Summary

Phase 2B executed targeted corrective remediation on branch `dev` (`ff9a8a9fe682e0807b0d8009211b28c12c5966d7` -> `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008`) without introducing any new features, backend services, or unauthorized remote changes. All local code, confidentiality, Markdown security, heading hierarchy, accessibility, credential, runtime alignment, and dead-code findings have been remediated and verified under **Node `v22.23.1`**.

- **Phase 2C (Remote Preflight, CSP Enforcement Validation & Sanitization Planning):** **GO**
- **Production Release / Merge to `main`:** **NO-GO** (blocked by `F-001` historical `.env` sanitization, `F-006` preview CSP validation before enforcement, and `F-007` remote GitHub/Vercel verification)

---

## 2. Repository Baseline & `audit:sync` Verification

- **Branch & Ancestry Verified:** `origin/dev` (`ff9a8a9fe682e0807b0d8009211b28c12c5966d7`, 11 commits ahead of `origin/main` `36a73bee8ea7caf34729ebbaac6ad48073c19cee`), `refactor/mission-2028-security-foundation` (`ae311f90776b1263b8bee18e95605e563fd98e64`).
- **Baseline Reconciliation (`F-004`):** Preserved `02888b4` and `ff9a8a9` report/workflow commits in `dev` history without rewriting history.
- **`scripts/sync-audit-docs.mjs` Inspection:** Confirmed read/write scope is strictly local (`reports/` and `docs/`), performs regex secret/personal-path scanning, parses Markdown tables statically without executing report content, is excluded from Vite `dist/` bundling, and performs zero network/Git operations.

---

## 3. Finding-by-Finding Remediation Matrix

| ID | Severity | Component | Summary | Blocker? |
| :--- | :--- | :--- | :--- | :--- |
| **F-001** | **CRITICAL** | Git history (`.env`, `server.js`) | Open (Owner-Gated): Historical `.env` remains in Git history across branches. No history rewrite or credential restoration performed; awaiting explicit owner confirmation of Gmail App Password revocation and sanitization authorization. | **YES** |
| **F-002** | **HIGH** | `scripts/publish-filter.ts`, `vite.config.ts`, `scripts/test-bundle-confidentiality.mjs` | Resolved: Replaced runtime-only filtering with AST-based `publishFilterPlugin()` (`apply: "build"`) stripping `draft`/`archived` entries from `RESEARCH_PUBLICATIONS`, `ARTICLES`, and `LAB_EXERCISES` before bundling, plus CI confidentiality gate. | No |
| **F-003** | **HIGH** | `src/components/common/SafeMarkdown.tsx`, `src/lib/urlValidation.ts` | Resolved: Migrated to `react-markdown@^10.1.0` + `remark-gfm@^4.0.1` (no `rehype-raw`/MDX) with centralized `validateSafeLinkUrl` / `validateSafeImageUrl` blocking `/\`, `\\`, `//`, control chars, encoded backslashes, `http:`, and external images. | No |
| **F-004** | **MEDIUM** | `reports/`, `docs/AUDIT_WORKFLOW.md` | Resolved: Reconciled Phase 1F (`00eafa0`) and documentation commits (`02888b4`, `ff9a8a9`) into baseline and preserved audit workflow. | No |
| **F-005** | **MEDIUM** | `src/components/common/SectionHeading.tsx`, 7 top-level pages | Resolved: Added `as?: "h1" \| "h2"` prop and set `as="h1"` on `/about`, `/projects`, `/research`, `/lab`, `/certifications`, `/articles`, and `/contact` (verified `h1Count === 1` across all 11 routes). | No |
| **F-006** | **MEDIUM** | `vercel.json` | Partially Remediated (Report-Only Retained): Pruned unused `images.unsplash.com` and `ik.imagekit.io` from `img-src`; retained `Content-Security-Policy-Report-Only` pending preview validation before switching to enforcing mode. | **YES** |
| **F-007** | **MEDIUM** | `.nvmrc`, `.github/workflows/ci.yml`, GitHub / Vercel | Partially Remediated (Local Aligned, Remote Open): Added `.nvmrc` (`22`), verified full suite under Node `v22.23.1`, and added `npm run test:confidentiality` to CI. Remote GitHub/Vercel settings and remote CI run remain unverified. | **YES** |
| **F-008** | **LOW** | `src/components/sections/`, `public/lovable-uploads/`, `package.json` | Resolved: Removed 16 unused legacy files/assets and uninstalled 6 unused packages (`@tanstack/react-query`, `next-themes`, `sonner`, `@radix-ui/react-toast`, `class-variance-authority`, `lovable-tagger`). | No |
| **F-009** | **LOW** | `SiteLayout.tsx`, `Navbar.tsx`, `LabDetail.tsx`, `App.tsx`, `index.html` | Resolved (Origin-independent): Added skip-to-content link, route focus/scroll + fragment preservation, `Escape` mobile-nav close, `aria-current="page"`, `aria-pressed`, visible focus rings, `<pre><code>` in `LabDetail`, `og:image`, and per-route `document.title` + meta description. (`canonical`/`sitemap.xml` deferred until production origin is verified in `F-007`.) | No |

---

## 4. Architecture, Dependency & Asset Changes

### Publication Confidentiality (`F-002`)
- `scripts/publish-filter.ts` parses `src/content/research.ts`, `src/content/articles.ts`, and `src/content/lab.ts` using the TypeScript compiler AST during `vite build` (`enforce: "pre"`, `apply: "build"`). Only inline object literals with `publicationStatus: "published"` are retained; non-literal references throw a build error. `validateAndFilterPublished()` in `src/content/publishing.ts` remains as runtime defense-in-depth for metadata/duplicate-ID/slug validation.
- **Sentinel Verification (`npm run test:confidentiality` under Node `v22.23.1`):**
  - `SENTINEL_RESEARCH_PUBLISHED_CTRL`, `SENTINEL_ARTICLE_PUBLISHED_CTRL`, `SENTINEL_LAB_PUBLISHED_CTRL`: **Present in `dist/` (3/3)**
  - `SENTINEL_RESEARCH_DRAFT_SECRET`, `SENTINEL_RESEARCH_ARCHIVED_SECRET`, `SENTINEL_ARTICLE_DRAFT_SECRET`, `SENTINEL_ARTICLE_ARCHIVED_SECRET`, `SENTINEL_LAB_DRAFT_SECRET`, `SENTINEL_LAB_ARCHIVED_SECRET`: **Absent from `dist/` (0/6 leaked)**
  - Status transition (`published` -> `archived` + rebuild): **Stale asset removed cleanly**.

### Markdown Renderer Rationale (`F-003`)
- Replaced the custom regex parser with `react-markdown@^10.1.0` + `remark-gfm@^4.0.1` (Node 22 & React 18 compatible, 0 `npm audit` advisories, no `rehype-raw`, no MDX).
- Centralized URL validation in `src/lib/urlValidation.ts` (`validateSafeLinkUrl`, `validateSafeImageUrl`) is enforced via both `urlTransform` and custom `a`/`img` components, validating decoded destinations and `new URL(trimmed, "https://portfolio.local")` resolution.
- **Bundle Impact:** JS bundle changed from `313.74 kB` (`96.11 kB` gzip) in Phase 2A to `486.44 kB` (`149.59 kB` gzip) due to `react-markdown` + `remark-gfm`; CSS decreased from `37.71 kB` (`7.30 kB` gzip) to `18.09 kB` (`4.45 kB` gzip) after dead-code removal; `public/lovable-uploads/` (5 PNGs) and `public/placeholder.svg` were removed from `dist/`.

### Credential Inventory Correction (`src/content/certifications.ts`)
- Retained 4 owner-confirmed earned credentials (`IBM Full Stack Software Developer Certification` 2024, `IBM AI Developer Certification` 2025, `DeFi (Decentralized Finance) For Everyone` 2025, `Web3 Solidity Developer` 2025), plus `Texas Level II Security Officer Registration`, `CompTIA Network+ Training Course` (Jason Dion), `CompTIA Network+` (ongoing study), `CompTIA Security+` (planned), and `AWS Solutions Architect – Associate` (planned).
- Removed `IBM AI Engineering Professional Certificate` from public display (`unconfirmed` status — not independently verified or represented as invalid).

---

## 5. Comprehensive Validation Evidence (Node `v22.23.1`)

- `npm ci`: Pass (0 vulnerabilities)
- `npx tsc -p tsconfig.app.json --noEmit` & `npx tsc -p tsconfig.node.json --noEmit`: Pass
- `npm run lint`: Pass (0 errors, 0 warnings)
- `npm test`: Pass (14/14 tests across `src/App.test.tsx` and `src/DetailRoutes.test.tsx`)
- `npm run test:confidentiality`: Pass (3/3 positive controls, 6/6 sentinels excluded, transition cleanup verified)
- `npm run build`: Pass (`dist/index.html` `1.25 kB`, CSS `18.09 kB`, JS `486.44 kB`)
- `npm audit --audit-level=high` & `npm audit --omit=dev`: Pass (0 vulnerabilities)
- Current-state secret scan: Pass (0 matches)
- Headless Chrome (`1440x900`, `768x1024`, `390x844`, `prefers-reduced-motion: reduce`) across 11 routes (33 checks): `h1Count === 1`, `overflow === false`, `badBlank === 0`, `missingAlt === 0`, `skipLink === true` on all 33 checks; screenshots retained outside the repository.
- `npm run audit:check`: Pass

---

## 6. Governance Boundaries & Remaining Blockers

- **Governance:** No `git push`, branch merge, deployment, history rewrite, or GitHub/Vercel setting modification was performed. `main`, `origin/main`, `origin/dev`, and `refactor/mission-2028-security-foundation` remain untouched.
- **Remaining Blockers:** `F-001` (owner confirmation of Gmail credential revocation + `git filter-repo` authorization), `F-006` (preview validation before switching CSP from `Report-Only` to enforcing), and `F-007` (remote GitHub/Vercel verification & CI run).

---

## 7. Final GO / NO-GO Assessments

- **Phase 2C (Remote Preflight, CSP Preview Validation & Sanitization Planning):** **GO**
- **Production Release / Merge to `main`:** **NO-GO** (blocked by `F-001`, `F-006`, `F-007`)
