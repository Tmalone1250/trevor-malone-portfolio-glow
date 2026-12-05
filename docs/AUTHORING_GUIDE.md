# Authoring Guide — Research & Technical Articles

## 1. Content Locations & Build-Time Exclusion
- Published research initiatives and publications live in `src/content/research.ts`.
- Published technical articles live in `src/content/articles.ts`.
- Templates live in `docs/templates/` (outside `src/`, never bundled).
- `validateAndFilterPublished()` in `src/content/publishing.ts` rejects duplicate slugs/IDs or missing required metadata, and excludes any item whose `publicationStatus` is not `"published"`.

## 2. Publication Lifecycle
- `draft`: Excluded from public listings, detail routes, and production rendering.
- `published`: Eligible for public display on `/research`, `/research/:slug`, `/articles`, and `/articles/:slug`.
- `archived`: Excluded from active public listings.

## 3. OPSEC & Pre-Publication Review Checklist
Before setting `publicationStatus: "published"` on any research publication, technical article, or network lab exercise, verify:
1. No credentials, API keys, tokens, or `.env` values.
2. No private home network topology details, public IP addresses, internal hostnames, MAC addresses, device identifiers, or VPN/remote access configurations. Use RFC 5737 (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) or clearly labeled synthetic lab-only addressing.
3. No employer/client-confidential procedures, restricted datasets, packet captures, or unauthorized network telemetry.
4. No sensitive screenshots or embedded image metadata (strip EXIF/GPS metadata before committing).
5. All images use locally hosted assets in `public/media/` with descriptive `alt` text.
6. Run `npm run lint`, `npm test`, `npm run build`, and `npx tsc -p tsconfig.app.json --noEmit` before committing.

## 4. Network Engineering Home Lab Documentation
- Lab exercises live in `src/content/lab.ts` (use `docs/templates/network-lab.md` as a starting template).
- Distinguish `completionStatus` (`"planned" | "in-progress" | "completed"`) from `publicationStatus` (`"draft" | "published" | "archived"`).
- Clearly label simulated environments (e.g., Cisco Packet Tracer, container labs) vs. physical hardware.
