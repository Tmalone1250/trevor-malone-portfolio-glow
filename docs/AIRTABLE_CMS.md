# Airtable portfolio CMS (preview)
This repository uses a dedicated server-side GET endpoint at /api/content. Airtable is the only active source for lab and research data; no static fallback. Existing Supabase migrations and database are retained for rollback.

## Preview setup
1. Create an Airtable personal access token with only data.records:read scope, restricted to the Portfolio CMS base. Do not post the token in chat, source code, or logs.
2. Add AIRTABLE_BASE_ID (base identifier) and AIRTABLE_READ_TOKEN (secret) as Preview environment variables in Vercel for feature/airtable-portfolio-cms; then redeploy that preview.
3. Verify GET /api/content returns only published content, seven labs and five initiatives at migration baseline; check lab detail, pagination, research, missing slugs, and failure handling.
4. Approve production separately, configure the same server-only environment variables there, and check the new deployment before retiring any old infrastructure.

## Data contract
Tables: Labs, Research Initiatives, Research Publications. Field names match the original SQL schema. Arrays and payload fields are JSON serialized. Stable id and slug must be unique within a table. Publication status must be explicitly published; missing/draft/archived rows are excluded. Publications referencing a non-public initiative are excluded. Do not store confidential material inside a published record.

## Cache and quota
The API caches only the validated public projection in function memory for at most three hours from refresh start. Concurrent misses coalesce; expired data is discarded and a failed refresh returns HTTP 503 instead of stale data. Browser/intermediary responses remain no-store; X-Content-Cache reports MISS, HIT or COALESCED. Updates, including archival, may take up to three hours to become visible on warm instances. For urgent removal, archive the record immediately and replace the active deployment with a fresh one (old deployment URLs can remain reachable, so protect/remove those separately if needed). Never publish confidential material. This is a per-instance best-effort cache, not a global quota ceiling: cold starts, concurrent instances, multiple deployments, pagination and other Airtable clients increase usage. Three calls per refresh at the baseline means about 744 calls in a 31-day month per continuously warm instance; monitor actual Airtable consumption and upgrade or implement a durable shared cache/rate budget if needed. No client-side write endpoint exists. The read token can access the base (not row-level RLS); the server applies the published-only boundary.


## Systems Administration CMS
The **Systems Administration** table in the same Portfolio CMS base supplies the learning baseline, roadmap and lab cards at /systems-admin through GET /api/systems-admin. The existing server-only environment variables are reused. This endpoint is separate from /api/content, so ordinary network lab and research traffic does not fetch this table. It uses the same published-only validation, hard three-hour per-instance cache, no-store response and failure policy. Each warm systems endpoint instance adds up to 248 calls per 31-day month (one page per refresh), plus cold starts, pagination and additional instances. Monitor combined quota.

Required fields: unique id and slug, title, summary, kind (baseline, roadmap, lab), status (ongoing-study, planned, active, completed, proposed), publication_status (draft, published, archived). sort_order is an integer. documentation_url is optional HTTPS evidence, required for completed labs. Start new work as draft; publish only sanitized, verified material. Planned roadmap entries may be publicly published without representing completed skills. Keep assessment scores, device identifiers and private lab output out of public rows. Archive to remove content, subject to the existing cache expiry policy. No browser-side credentials, writes, or static record fallback.

Verify the preview endpoint and page with the configured read token before merging. Confirm both endpoints independently, including loading, empty and provider failure states. GitHub remains the detailed evidence repository; Airtable is the source of public summaries and progress statuses.


### Systems Administration detail pages
Each published lab is linked using its stable slug at /systems-admin/:slug. The optional multiline text field detail_sections stores a JSON array of objects, each with a nonempty title (max 160 characters) and markdown (max 30,000 characters), up to 30 sections. Only these two properties are projected, only for published lab rows. Leave blank for summary-only labs. Use sanitized Markdown from the reviewed A+ lab documentation; the existing safe Markdown renderer supports tables, code and lists and validates URLs. GitHub evidence links remain separate. Update sections alongside the summary when publishing future labs; no additional upstream requests or table are required. Never put private scores, raw device identifiers, credentials or confidential evidence in the public detail field.
