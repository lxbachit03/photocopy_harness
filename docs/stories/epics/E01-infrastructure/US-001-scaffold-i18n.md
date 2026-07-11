# US-001 Next.js Scaffold, Design Tokens, and Bilingual Routing

Intake: #2. Epic: E01 (SPEC Phase 0, US-0.1 subset).

## Status

implemented

## Lane

normal

## Product Contract

The repository contains a deployable Next.js (App Router, TypeScript,
Tailwind) application at `src/frontend/`, with `src/backend/` reserved for
server-side non-Next source (human-directed structure, intervention #1).
All public routes live under `/vi`
and `/en`; visiting `/` (or any unprefixed path) redirects to the `/vi`
variant. The design tokens and fonts from the design handoff are wired in as
the single styling source. Placeholder locale pages render server-side.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/i18n-seo.md`
- `docs/product/design-system.md`

## Acceptance Criteria

- `npm run build` succeeds; locale pages are statically generated.
- `GET /` redirects to `/vi`; unprefixed paths redirect to their `/vi`
  variant.
- `/vi` and `/en` render server-side: full text content visible in the raw
  HTML response.
- Tailwind theme exposes the handoff tokens (ink, body, muted, faint, navy,
  navy-tint, zalo, paper, admin, line, success/warning/danger) and the two
  font families (Be Vietnam Pro via `--font-sans`, Lora via `--font-serif`)
  loaded through `next/font`.
- `.env.example` documents the Supabase/R2/Zalo variables needed by later
  stories; no client code reads them yet.

## Out of Scope (human checklist, not agent-verifiable)

- [x] Create the Supabase project and fill env values. Done 2026-07-11:
      Supabase project provisioned; all env vars from `.env.example` filled in
      `src/frontend/.env.local` and pushed to Vercel (production + preview).
      R2 S3 credentials verified end-to-end (PUT via S3 API, public read via
      `cdn.photohoangdung.website`). Note: the R2 token is Object Read & Write
      scoped to all account buckets — bucket-scoped tokens returned
      AccessDenied despite verifying active (Cloudflare-side binding issue).
- [x] Create the Cloudflare R2 bucket, enable public read, attach the CDN
      subdomain. Done 2026-07-10: bucket `photocopyhoangdung` (APAC), custom
      domain `cdn.photohoangdung.website` attached (public dev URL stays
      disabled; public read goes through the CDN domain only).
- [x] Import the repo into Vercel with Root Directory set to `src/frontend`,
      attach the customer domain, verify HTTPS. Done 2026-07-10: project
      `photocopy-harness` linked to GitHub `lxbachit03/photocopy_harness`
      (production branch `main`); domain `photohoangdung.website` (+ `www`
      308-redirect) attached, DNS zone moved from tenten.vn nameservers to
      Cloudflare, records currently proxied through Cloudflare with Universal
      SSL; apex and www return 200 over HTTPS.

These complete the remaining SPEC US-0.1 criteria and need owner accounts.

## Design Notes

- Commands: none (no data writes in this story).
- Queries: none.
- API: none.
- Tables: none.
- Domain rules: locale set is `['vi', 'en']`, default `vi`; EN falls back to
  VI when a translation is missing (helper prepared in `src/lib/i18n.ts`).
- UI surfaces: root layout under `src/app/[locale]/`, minimal placeholder
  home page proving tokens + fonts; real pages arrive in E02+.

## Validation

When updating durable proof status, use numeric booleans:
`scripts/bin/harness-cli story update --id US-001 --unit 1 ...`.

| Layer | Expected proof |
| --- | --- |
| Unit | Not required for scaffold (no logic beyond config); i18n fallback helper covered when first used in E02 |
| Integration | `npm run build` passes (SSG of both locales) |
| E2E | `curl` proof: `/` → 307 `/vi`; `/vi` and `/en` HTML contain rendered content |
| Platform | Deferred to Vercel deploy (human checklist) |
| Release | Deferred to Phase 5 |

## Harness Delta

- App source lives under `src/frontend` (Next.js) and `src/backend`
  (reserved), per human direction at implementation start (intervention #1).
  Vercel needs Root Directory `src/frontend`.

## Evidence

Validated 2026-07-07 (local, production build + server):

- `npm run lint` — pass, no findings.
- `npm run build` — pass; `/vi` and `/en` prerendered as SSG, proxy
  registered. Recorded as the story verify command
  (`cd src/frontend && npm run build`), result: pass.
- `curl` against `next start`:
  - `GET /` → 308 → `/vi`
  - `GET /lien-he` → 308 → `/vi/lien-he`
  - `GET /vi` → HTML contains `lang="vi"` and the full Vietnamese placeholder
    copy in the raw response (SSR proof).
  - `GET /en` → HTML contains `lang="en"` and the English copy.
  - `GET /fr` → 308 → `/vi/fr` (invalid locale falls through to 404 under
    `/vi`).

Notes:

- Next.js 16 renamed `middleware` to `proxy`; implemented as `src/proxy.ts`
  (see generated `src/frontend/AGENTS.md` pointing at bundled Next 16 docs).
- Environment friction during implementation: macOS TCC revoked Documents
  access mid-session after an unsandboxed binary run; resolved by the human
  granting Full Disk Access. A sandbox-created `src/` became unreadable
  (xattr) and was deleted via Finder; the scaffold was recreated unsandboxed.
