# Phase 2D.1 Historical Sanitization Preparation Report

**Phase Identifier:** `Phase 2D.1`  
**Audit Date:** 2026-12-06  
**Target Repository:** `Tmalone1250/trevor-malone-portfolio-glow`  
**Target Branch:** `dev`  
**Expected Baseline `HEAD`:** `dc214f3dcafcbefb17ab90a50c5a6a490bda63f2`  
**Observed Baseline `HEAD`:** `180ea278e1f70e855286b7ff5f31e9594125e27b` (1 prior Phase 2D.1 draft commit above `dc214f3`; superseded by this report)  
**Implementation Commit:** `6cba9f294fe1fb4736ef04501fd0cc98bb8d1008`  
**Audit Mode:** Preparation only (no backups created, no history rewritten, no pushes, no deployment changes)

---

## 1. Baseline Verification

| Reference | Expected State | Observed State | Status |
| :--- | :--- | :--- | :--- |
| `dev` | `dc214f3dcafcbefb17ab90a50c5a6a490bda63f2` | `180ea278e1f70e855286b7ff5f31e9594125e27b` (parent `dc214f3`) | **Verified (1 doc commit ahead)** |
| `origin/dev` | `bfb5dbfac05bbb2a2948a9212839b26754c28a78` | `bfb5dbfac05bbb2a2948a9212839b26754c28a78` | **Match** |
| `main` & `origin/main` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | `36a73bee8ea7caf34729ebbaac6ad48073c19cee` | **Match** |
| `refactor/mission-2028-portfolio` | `ff9a8a9fe682e0807b0d8009211b28c12c5966d7` | `ff9a8a9fe682e0807b0d8009211b28c12c5966d7` | **Match** |
| `refactor/mission-2028-security-foundation` | `ae311f90776b1263b8bee18e95605e563fd98e64` | `ae311f90776b1263b8bee18e95605e563fd98e64` | **Match** |
| Working Tree | Clean | Clean (`git status -s` empty) | **Match** |

- All Phase 2B implementation changes (`6cba9f2`), Phase 2C documentation (`e7ea13f`, `dc214f3`), and `scripts/sync-audit-docs.mjs` are intact.
- **Gmail App Password Revocation:** **OWNER-CONFIRMED** (December 6, 2026; not independently verified).

---

## 2. Tooling Installation Status

- **OS:** Ubuntu `26.04.1 LTS` (`resolute`)
- **Installed Tools:** `git 2.53.0`, `/usr/bin/gpg`, `/usr/bin/openssl`, `/usr/bin/pip3`.
- **`git-filter-repo` Status:** **Not installed** (`Installed: (none)`).
- **Recommended Trusted Installation Method:** Official Ubuntu `resolute/universe` APT package (`git-filter-repo` `2.47.0-3` from `us.archive.ubuntu.com/ubuntu`). Requires elevated privileges (`sudo apt-get update && sudo apt-get install -y git-filter-repo`); not executed during preparation.

---

## 3. Historical Exposure Scope (Redacted)

- **Exposed Sensitive File:** `.env` (blob `d8852911f4d86a07543186189d8b723fd17a1ae9`, 3 lines).
- **Commit Scope:** Added in `fd15012971c96c76d24f14a4bb23cc2703b73686`, deleted in `93724c12e407642edd0163ee44684ed892a01757`. Zero renames or copies (`-M -C`).
- **`server.js` Assessment:** `server.js` (43 lines at `fd150129`) contains **no hardcoded credential literals**; it only references `process.env.CONTACT_EMAIL_PASS`, `process.env.CONTACT_EMAIL_USER`, and `process.env.PORT`. **Does not require historical removal.**
- **Additional Secret Scan (`git rev-list --all`):** `0` additional high-confidence secret pattern hits across all commits.
- **Affected References:** `dev`, `origin/dev`, `main`, `origin/main`, `refactor/mission-2028-portfolio`, `refactor/mission-2028-security-foundation` (`0` tags, `0` forks).

---

## 4. Encrypted Recovery Storage Readiness

- **Unsuitable Workspace Filesystem:** The repository sits on `fuseblk` (`777` permissions), which cannot enforce owner-only permissions.
- **Verified Recovery Filesystem:** `$HOME` resides on `ext4` (`/dev/mapper/ubuntu--vg-ubuntu--lv`, `205G` available, `750` owner permissions; `$HOME/.gnupg` `700`).
- **Prepared Location (Not Yet Created):** `~/.local/share/mission-2028-recovery/` (`chmod 700`, `umask 077`, local non-cloud-synced `ext4`).
- **Encryption-From-Creation Strategy:** Stream `git bundle create - --all | gpg --symmetric --cipher-algo AES256 --output ~/.local/share/mission-2028-recovery/repo-backup-20261206.bundle.gpg` so no plaintext bundle or mirror with `.env` ever hits disk. Store passphrase separately; retain for 30 days post-Phase 2D.3 verification, then shred/delete.

---

## 5. Vercel Deployment Safeguards

- **Current Behavior:** Pushing `dev` triggers Vercel Preview (`8328241263`); pushing a rewritten `main` (even with identical tree `36a73be`) changes the commit SHA and **would trigger a Vercel Production build** unless paused.
- **Required Owner Safeguard (Before Phase 2D.3):**
  1. In Vercel Project Settings -> Git, temporarily pause automatic deployments (or set an Ignored Build Step returning `0` during the force-push window) without disconnecting the integration or deleting existing deployments.
  2. Restore automatic deployments after Phase 2D.3 completes and verify `main` Production (`36a73be` equivalent) and `dev` Preview remain intact.

---

## 6. Proposed Phase 2D.2 Procedure (Isolated History Sanitization)

1. Install `git-filter-repo` (`2.47.0-3` via `apt-get`) and verify version.
2. Create the encrypted-from-creation GPG bundle in `~/.local/share/mission-2028-recovery/` (`chmod 700`).
3. Create an isolated mirror clone in `/tmp/mission-2028-sanitize.git` (`chmod 700`).
4. Run `git filter-repo --invert-paths --path .env` in the isolated mirror.
5. Verify `git rev-list --all --objects -- .env` and `git log --all --full-history -- .env` are empty and `d8852911f4d86a07543186189d8b723fd17a1ae9` is absent.
6. Verify tree equivalence (`git diff-tree` / `git rev-parse <branch>^{tree}`) against pre-sanitization `main`, `dev`, `refactor/mission-2028-portfolio`, and `refactor/mission-2028-security-foundation` (preserving all 6 projects, 4 confirmed credentials, 5 research initiatives, 6 lab categories, Phase 2B implementation, and audit reports).
7. Record exact old-to-new commit SHA mappings for all 4 branches.
8. Run `npx tsc`, `npm run lint`, `npm test`, `npm run test:confidentiality`, `npm run build`, and `npm run audit:check` against a clean checkout of sanitized `dev`.

---

## 7. Proposed Phase 2D.3 Procedure (Remote Synchronization)

1. Confirm Vercel deployment pause safeguard is active and `main`/`dev` branch protection allows owner `--force-with-lease`.
2. Push sanitized branches individually using explicit expected remote SHAs (never `--force`, never `--mirror`, never backup refs):
   - `git push --force-with-lease=refs/heads/main:36a73bee8ea7caf34729ebbaac6ad48073c19cee origin <new-main>:refs/heads/main`
   - `git push --force-with-lease=refs/heads/dev:bfb5dbfac05bbb2a2948a9212839b26754c28a78 origin <new-dev>:refs/heads/dev`
   (plus `refactor/mission-2028-portfolio` and `refactor/mission-2028-security-foundation` if tracked remotely).
3. Verify remote ancestry and confirm `fd150129` is no longer reachable via remote branch heads.
4. Contact GitHub Support if cached commit views for `fd150129` require GC/cache purge.
5. Re-clone fresh local working copies and discard contaminated local refs (never merge old history into rewritten branches).

---

## 8. Phase 2E Governance Recommendations (Deferred)

- Run `.github/workflows/ci.yml` on both `push` to `dev` and `pull_request` to `main` with `permissions: contents: read` and SHA-pinned actions.
- Enable `main` branch protection requiring PRs, CI status checks, and blocking force-pushes post-Phase 2D.3.
- Enable GitHub Secret Scanning / Push Protection, maintain weekly Dependabot, require Vercel deployment approvals where supported, and keep sensitive unredacted evidence outside the public repo.

---

## 9. Required Owner Actions, Blockers & GO / NO-GO Assessments

| ID | Severity | Component | Summary | Blocker? |
| :--- | :--- | :--- | :--- | :--- |
| **F-001** | **CRITICAL** | Git history (`.env`) | Historical `.env` (`d8852911`) reachable across all branches. Gmail revocation OWNER-CONFIRMED (2026-12-06); awaiting `sudo apt-get install git-filter-repo`, Vercel pause confirmation, and Phase 2D.2 execution authorization. | **YES** |
| **F-006** | **MEDIUM** | `vercel.json` | CSP remains `Content-Security-Policy-Report-Only`; preview validation deferred to Phase 2E. | **YES** |
| **F-007** | **MEDIUM** | GitHub / Vercel | `main` branch protection `false`; remote CI run, Vercel env vars, runtime config, and canonical production domain remain unverified. | **YES** |

### Final GO / NO-GO Assessments

- **Phase 2D.2 (Isolated History Sanitization):** **GO (Conditional on installing `git-filter-repo` and explicit owner authorization)**
- **Production Release / Merge to `main`:** **NO-GO** (blocked by `F-001`, `F-006`, `F-007`)
