# Phase 2C Repository Security & Deployment Preflight

**Phase Identifier:** `Phase 2C`  
**Audit Date:** 2026-12-06  
**Target Repository:** `Tmalone1250/trevor-malone-portfolio-glow`  
**Target Branch:** `dev`  
**Observed Local & Remote `dev` Commit:** `bfb5dbfac05bbb2a2948a9212839b26754c28a78`  
**Implementation Commit:** `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008`  
**Audit Mode:** Strictly read-only inspection & local audit documentation

---

## 1. Repository Baseline Verification

| Item | Expected Baseline | Observed State | Status |
| :--- | :--- | :--- | :--- |
| Local Branch | `dev` | `dev` (`bfb5dbfac05bbb2a2948a9212839b26754c28a78`) | **VERIFIED** |
| Local `HEAD` | `bfb5dbfac05bbb2a2948a9212839b26754c28a78` | `bfb5dbfac05bbb2a2948a9212839b26754c28a78` | **VERIFIED** |
| Implementation Commit | `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008` | `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008` | **VERIFIED** |
| Remote `origin/dev` | `ff9a8a9fe682e0807b0d8009211b28c12c5966d7` (expected 2 behind) | `bfb5dbfac05bbb2a2948a9212839b26754c28a78` (0 ahead/behind) | **DRIFT (Already Pushed)** |
| `main` & `origin/main` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | **VERIFIED** |
| Security Foundation | `ae311f90776b1263b8bee18e95605e563fd98e64` | `ae311f90776b1263b8bee18e95605e563fd98e64` | **VERIFIED** |
| Working Tree | Clean | Clean (`git status -s` empty) | **VERIFIED** |

**Baseline Discrepancy Note:** Both `refs/remotes/origin/dev` and GitHub's `/branches` API confirm `origin/dev` is already at `bfb5dbfac05bbb2a2948a9212839b26754c28a78` (pushed at `2026-12-06T15:32:33Z`), triggering Vercel Preview deployment `8328241263`.

---

## 2. Phase 2B Reconciliation & Bundle Size Investigation

All Phase 2B local remediations (`6cba9f294fe1fb4736ef04501fd0cc98bb8d1008` and `bfb5dbfac05bbb2a2948a9212839b26754c28a78`) were independently re-verified read-only under **Node `v22.23.1`**:

- **`F-002` (Build-Time Confidentiality):** Re-verified via `npm run test:confidentiality` (`3/3` published controls present in `dist/`, `0/6` draft/archived sentinels leaked, status transition cleanup verified).
- **`F-003` (Markdown Security):** Re-verified via `npm test` (`14/14` passing across `src/App.test.tsx` and `src/DetailRoutes.test.tsx`), confirming `react-markdown@^10.1.0` + `remark-gfm@^4.0.1` with `src/lib/urlValidation.ts`.
- **`F-005` / `F-008` / `F-009`:** Verified per-page `<h1>`, legacy dead-code removal, 4 owner-confirmed earned credentials (with `IBM AI Engineering Professional Certificate` removed from public display), accessibility, and `audit:check`.
- **Bundle Size Investigation (`313.74 kB` -> `486.44 kB`):** Isolated `esbuild` measurement of `react-markdown@^10.1.0` + `remark-gfm@^4.0.1` (including `unified`, `micromark`, `mdast-util-*`, `hast-*`, `unist-*`) accounts for **`166,607` bytes (`166.61 kB` minified)**, explaining ~96.5% of the `+172.70 kB` JS increase. CSS decreased from `37.71 kB` to `18.09 kB` after dead-code removal.

---

## 3. GitHub Repository Preflight Matrix

Inspected via read-only GitHub REST API (`https://api.github.com/repos/Tmalone1250/trevor-malone-portfolio-glow`; `gh` CLI not installed locally):

| Setting / Prerequisite | Observed State | Classification |
| :--- | :--- | :--- |
| Repository Visibility | Public (`private: false`) | **VERIFIED** |
| Default Branch | `main` (`36a73bee8ea7caf34729ebbaac6ad48073c19cee`) | **VERIFIED** |
| Remote Branches | `dev` (`bfb5dbf`), `main` (`36a73be`) only | **VERIFIED** |
| Remote Tags | None (`[]`) | **VERIFIED** |
| Open Pull Requests / Forks | `0` open PRs, `0` forks | **VERIFIED** |
| Branch Protection (`main`, `dev`) | `/branches` reports `protected: false` on both; detailed protection endpoints return HTTP 401 without token | **BLOCKED** (Unprotected `main`) |
| Repository Rulesets | Empty (`[]`) | **VERIFIED** |
| Collaborators & Webhooks | HTTP 401 without authenticated `gh` / token | **UNVERIFIED** |
| GitHub Actions CI | `.github/workflows/ci.yml` configured for `main` only; `0` workflow runs on `dev` | **UNVERIFIED** (Remote Run) |
| Deployment Integrations | `vercel[bot]` active via GitHub Deployments API | **VERIFIED** |

---

## 4. Vercel Deployment Preflight Matrix

Inspected via GitHub Deployments API and read-only `curl -sI` against the latest preview URL (`vercel` CLI not installed locally):

| Setting / Prerequisite | Observed State | Classification |
| :--- | :--- | :--- |
| Repository Connected to Vercel | Yes (`vercel[bot]` deployments recorded) | **VERIFIED** |
| Preview Deployment (`dev` `bfb5dbf`) | Deployment `8328241263`, `state: "success"`, `created_at: 2026-12-06T15:32:51Z` | **VERIFIED** |
| Production Deployment (`main` `36a73be`) | Deployment `4627905201`, `state: "success"`, `created_at: 2026-05-09T00:07:39Z` | **VERIFIED** |
| Automatic Deployment Behavior | `dev` push triggered automatic Preview deployment (`8327648542` at `ff9a8a9`, `8328241263` at `bfb5dbf`) | **VERIFIED** |
| Deployment Protection | Preview URL returns `HTTP/2 302` to `vercel.com/sso-api` (Vercel Authentication active on Preview) | **VERIFIED** |
| Vercel Project ID / Custom Domain | Deployment-specific `*.vercel.app` URLs observed; canonical production domain unconfirmed | **UNVERIFIED** |
| Build Command / Output Dir / Node Runtime | Inferred from `package.json` / `vercel.json` / `.nvmrc`; Vercel dashboard overrides unqueried | **UNVERIFIED** |
| Environment Variables (Names & Scope) | Inaccessible without Vercel CLI/dashboard auth (legacy `.env` removed in `93724c1`) | **UNVERIFIED** |

---

## 5. Historical Credential Exposure Inventory (`F-001`)

Redacted inspection (`git log --all --full-history --stat` and `git branch -a --contains`):

- **Affected Historical Paths:** `.env` (3 lines) and `server.js` (43 lines). No other `.env*`, `.pem`, `.key`, `id_rsa`, `id_ed25519`, or `credentials` paths exist in Git history.
- **Affected Commits:** Added in `fd15012971c96c76d24f14a4bb23cc2703b73686` (`2025-07-08`), deleted from tree in `93724c12e407642edd0163ee44684ed892a01757` (`2026-12-05`).
- **Reachable References:** `dev`, `origin/dev`, `main`, `origin/main`, `refactor/mission-2028-portfolio`, `refactor/mission-2028-security-foundation`. Tags: none (`[]`). Forks: `0`.
- **Credential Revocation Status:** **OWNER-CONFIRMED** (not independently verified). On **2026-12-06**, the repository owner explicitly confirmed: *"I confirm that I explicitly revoked the exposed Gmail App Password."*
- **Historical Git Exposure Status:** **OPEN / UNRESOLVED** — `.env` remains reachable in public Git history; `F-001` cannot be closed solely on credential revocation.

---

## 6. Updated Phase 2D History Sanitization Execution Plan

1. **Tooling & Prerequisites:**
   - **Gmail App Password Revocation:** **OWNER-CONFIRMED** (2026-12-06; not independently verified).
   - **Phase 2D Sanitization Authorization:** **PENDING** (separate explicit authorization required).
   - **Tooling:** Install `git-filter-repo` (currently absent locally).
2. **Encrypted Offline Backup:** Create a full `git clone --mirror` backup stored in encrypted offline storage with restricted owner-only permissions; never push or publish recovery bundles.
3. **Isolated Sanitization:** Run `git filter-repo --invert-paths --path .env` in an isolated temporary mirror clone (preserving `server.js` deletion or optionally pruning only `.env` while keeping Phase 2B implementation `6cba9f2` and reports intact).
4. **Verification Before Push:**
   - Confirm `git log --all --full-history -- .env` returns empty across `dev`, `main`, `refactor/mission-2028-portfolio`, and `refactor/mission-2028-security-foundation`.
   - Record old-to-new commit SHA mappings for all rewritten branches.
   - Re-run `npx tsc`, `npm run lint`, `npm test`, `npm run test:confidentiality`, `npm run build`, and `npm run audit:check`.
5. **Coordinated Force-Push & Protection:** Temporarily ensure force-push is permitted for the owner if branch protection is added beforehand, pause/avoid unintended preview triggers where applicable, execute `git push --force-with-lease` for `main`, `dev`, `refactor/mission-2028-portfolio`, and `refactor/mission-2028-security-foundation`, then enable branch protection on `main` (and `dev` if desired).
6. **GitHub Cache & Collaborator Sync:** Request GitHub Support cache/PR-ref purge for `fd150129` if needed, and re-clone fresh local working copies (never merge old history back into rewritten branches).

---

## 7. Production Origin, SEO & CSP Enforcement Readiness (`F-006`, `F-009`)

- **Production Origin (`F-009`):** Canonical production origin remains **UNVERIFIED** (only deployment-specific `*.vercel.app` URLs were observed via GitHub Deployments). Origin-dependent `<link rel="canonical">`, `og:url`, and `sitemap.xml` (published-only routes, excluding `draft`/`archived` and `*`) remain deferred until owner confirmation.
- **Phase 2E CSP Enforcement Checklist (`F-006`):**
  1. Authenticate to Vercel Preview (`8328241263` or latest `dev` preview) and verify all 11 public routes render cleanly.
  2. Verify `SafeMarkdown` rendering, local `/media/*` images, external `https:` links (`rel="noopener noreferrer"`), local fonts, inline styles (`style-src 'self' 'unsafe-inline'`), client-side routing, and `prefers-reduced-motion`.
  3. Confirm zero `Content-Security-Policy-Report-Only` console violations and verify HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` response headers.
  4. **Acceptance Criterion:** 0 CSP violations across all routes before promoting `Content-Security-Policy-Report-Only` to `Content-Security-Policy`.

---

## 8. Audit Publication Safety & Active Findings

- `reports/` and `docs/` are absent from `dist/` (verified).
- No secret values, `.env` contents, or personal filesystem paths appear in `reports/`. Raw browser screenshots and unredacted logs remain outside the repository.

| ID | Severity | Component | Summary | Blocker? |
| :--- | :--- | :--- | :--- | :--- |
| **F-001** | **CRITICAL** | Git history (`.env`) | Historical `.env` (`fd150129`) remains reachable on `dev`, `origin/dev`, `main`, `origin/main`, and refactor branches. Gmail App Password revocation is **OWNER-CONFIRMED** (2026-12-06, not independently verified); `git-filter-repo` not installed and Phase 2D authorization pending. | **YES** |
| **F-006** | **MEDIUM** | `vercel.json` | CSP remains `Content-Security-Policy-Report-Only`; preview SSO prevented automated external header/violation inspection. | **YES** |
| **F-007** | **MEDIUM** | GitHub / Vercel | `main` and `dev` branch protection `false`; collaborators/webhooks, Vercel env vars, runtime config, canonical domain, and remote CI run remain unverified. | **YES** |

---

## 9. Required Owner Actions & Final GO / NO-GO Assessments

1. **Gmail Credential Revocation (`F-001`):** **OWNER-CONFIRMED** on 2026-12-06 (not independently verified). Historical Git exposure remains open until Phase 2D sanitization completes.
2. **Authorize Phase 2D History Sanitization (`F-001`):** Explicitly authorize installing `git-filter-repo`, creating an encrypted offline mirror backup, rewriting Git history across affected branches, and force-pushing with `--force-with-lease`.
3. **Verify Vercel Settings & Preview (`F-006`, `F-007`):** Confirm canonical production domain, Node 22 runtime, zero legacy env vars, and validate `Content-Security-Policy-Report-Only` on Vercel Preview.
4. **Configure GitHub Protection (`F-007`):** Enable `main` branch protection and required CI status checks after Phase 2D history sanitization.

### Final GO / NO-GO Assessments

- **Phase 2D (History Sanitization — credential revocation OWNER-CONFIRMED; awaiting explicit Phase 2D execution authorization & `git-filter-repo`):** **GO (Conditional on Explicit Phase 2D Authorization)**
- **Production Release / Merge to `main`:** **NO-GO** (blocked by `F-001`, `F-006`, `F-007`)
