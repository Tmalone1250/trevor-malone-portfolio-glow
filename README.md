# Trevor Malone Portfolio

Personal portfolio website for Trevor Malone, Software and AI Engineer. It showcases professional background, featured projects, certifications, and professional contact links.

## Tech stack
Vite, React 18, TypeScript, Tailwind CSS, shadcn/ui, React Router. The site is a static single-page app with no backend.

## Package manager
**npm** is canonical (`package-lock.json`). Do not use bun/yarn/pnpm or commit other lockfiles.

## Development
```sh
npm ci          # clean, reproducible install from the lockfile
npm run dev     # dev server on http://localhost:8080
npm run lint
npx tsc -p tsconfig.app.json --noEmit
```

## Production build
```sh
npm run build   # outputs dist/
npm run preview # serve the build locally
```
`vercel.json` rewrites all routes to `index.html` for client-side routing.

## Contact architecture
The contact section contains static links only (email via `mailto:`, LinkedIn, GitHub). There is no form submission, server, API, database, or authentication system. The former Express/Gmail contact backend was retired.

## Environment and credentials
The application requires **no environment variables or secrets**. Never commit `.env*` files, keys, or tokens; `.gitignore` blocks common credential files. If a secret is ever needed, store it in the hosting provider's environment settings, not in the repository.

## Audit documentation & synchronization
Release readiness and security audits are governed by [docs/AUDIT_WORKFLOW.md](docs/AUDIT_WORKFLOW.md) and indexed in [reports/AUDIT_STATUS.md](reports/AUDIT_STATUS.md).

```sh
npm run audit:sync   # regenerate reports/AUDIT_STATUS.md from phase reports
npm run audit:check  # verify report metadata, OPSEC rules, and sync status (enforced in CI)
```

## Known security limitations
- A historical Gmail credential remains in Git history (the repository is public). It was removed from the current tree only; treat it as compromised and keep it revoked. History has not been rewritten.
- No Content Security Policy or security headers are configured yet.
- `npm audit` currently reports known vulnerabilities in dependencies (see the Phase 0C report); remediation is planned.
- Lint currently reports pre-existing errors in a few files; no CI is configured yet.
- Some images are loaded from third-party hosts (GitHub, Unsplash, ImageKit).
