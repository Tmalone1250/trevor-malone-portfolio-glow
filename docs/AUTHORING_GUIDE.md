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
Before setting `publicationStatus: "published"`, verify:
1. No credentials, API keys, tokens, or `.env` values.
2. No private home network IPs, MAC addresses, hostnames, ISP details, or firewall dumps (use RFC 5737 `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` or clearly labeled synthetic examples).
3. No employer/client-confidential procedures, restricted datasets, or unauthorized network telemetry.
4. All images use locally hosted assets in `public/media/` with descriptive `alt` text.
5. Run `npm run lint`, `npm test`, `npm run build`, and `npx tsc -p tsconfig.app.json --noEmit` before committing.
