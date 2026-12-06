# Audit Documentation & Synchronization Workflow

This document defines the permanent audit documentation, finding-tracking, OPSEC review, and private-repository synchronization workflow for the **Mission 2028** portfolio modernization project (`Tmalone1250/trevor-malone-portfolio-glow`).

---

## 1. Canonical Locations & Repositories

| Artifact | Location | Purpose |
| :--- | :--- | :--- |
| Workflow Specification | `docs/AUDIT_WORKFLOW.md` | Governs audit cadence, metadata, OPSEC review, and sync rules. |
| Report Template | `docs/templates/audit-report.md` | Standard structure for phase and readiness audits. |
| Local Canonical Reports | `reports/phase_<id>_<slug>.md` | Canonical local storage for all audit and implementation reports. |
| Live Audit Index | `reports/AUDIT_STATUS.md` | Machine-synchronized index of all local reports, open findings, and release gates. |
| Sync & Validation Script | `scripts/sync-audit-docs.mjs` | Synchronizes `reports/AUDIT_STATUS.md` and enforces metadata/OPSEC checks. |
| Private Audit Repository | `Tmalone1250/mission-2028-portfolio-audits` | Private, independently initialized repository for reviewed & sanitized reports (`reports/`). |

---

## 2. Required Report Metadata & Structure

Every report in `reports/` must use a descriptive, consistent Markdown filename (`reports/phase_<phase>_<topic>.md`) and include:

- **Phase identifier** (e.g., `Phase 2A`, `Phase 2B`)
- **Audit or implementation date** (`YYYY-MM-DD`)
- **Target repository** (`Tmalone1250/trevor-malone-portfolio-glow`)
- **Target branch** (e.g., `refactor/mission-2028-portfolio`)
- **Starting commit** (SHA)
- **Audited implementation commit** (SHA)
- **Final implementation commit**, where applicable (SHA, distinguishing implementation commits from subsequent report-only commits)
- **Validation results** (`tsc`, `lint`, `test`, `build`, `npm audit`, `audit:check`)
- **Findings** (using stable IDs `F-001`, `F-002`, ...)
- **Release blockers** (explicit `YES` / `No` column)
- **Governance boundaries** (active restrictions on pushes, merges, deployments, or sanitization)
- **GO / NO-GO assessment**

Always use **repository-relative file references** (e.g., `src/content/publishing.ts` or `../src/content/publishing.ts`) instead of absolute local filesystem paths.

---

## 3. Documentation Security & OPSEC Review

Before committing or synchronizing any report to `reports/` or `Tmalone1250/mission-2028-portfolio-audits`, perform a documentation security and OPSEC review to **exclude or redact**:

1. Credentials and authentication material
2. API keys and tokens
3. Sensitive historical secret values
4. Private infrastructure information
5. Personal filesystem details (e.g., local home directory paths or local file URIs)
6. Confidential employer or client information
7. Private account identifiers
8. Unnecessary sensitive vulnerability reproduction details
9. Unsanitized logs and screenshots

Keep unredacted evidence, raw logs, and screenshots outside public repositories. Preserve sufficient technical evidence for authorized engineering review.

---

## 4. Local & Private Audit Repository Synchronization

After each completed phase:

1. **Save the report** in the portfolio's local `reports/` directory using `docs/templates/audit-report.md`.
2. **Synchronize and verify locally**:
   ```sh
   npm run audit:sync
   npm run audit:check
   ```
3. **Perform the documentation security review** (confirming zero personal paths, secrets, or restricted data).
4. **Synchronize to the private audit repository** (`Tmalone1250/mission-2028-portfolio-audits`):
   - Confirm the target repository is **private**, has **clean independent Git history** (never cloned/forked from the portfolio repo), and has **no deployment integration**.
   - Copy only reviewed and sanitized Markdown reports into its `reports/` directory (never application source code, `.env` files, Git objects, recovery bundles, or raw evidence).
   - Commit the report separately, push the documentation commit, and verify remote synchronization (recording repository URL, branch, commit SHA, and report path).

---

## 5. Portfolio Repository Restrictions

Until separately authorized release phases:

- Do **not** push `refactor/mission-2028-portfolio` or `refactor/mission-2028-security-foundation`.
- Do **not** push or merge `main`.
- Do **not** publish contaminated Git history through a new branch, tag, or repository.
- Do **not** deploy the portfolio or modify GitHub/Vercel deployment settings.
- Do **not** perform historical secret sanitization.

---

## 6. Automated Enforcement (CI Gate)

`.github/workflows/ci.yml` runs `npm run audit:check` on pushes/PRs to `main`, failing if `reports/AUDIT_STATUS.md` is out of sync, required report metadata is missing, or secret/personal-filesystem patterns are detected in `reports/` or `docs/`.
