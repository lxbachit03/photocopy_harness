# US-006 About Page

Intake: #5. Epic: E05 (SPEC Phase 4 render side of US-4.2; the admin edit
form is E03/E04 scope). Mockups: `2h` (desktop), `3b` (mobile).

## Status

implemented

## Lane

normal

## Product Contract

Visitors read the company story at `/{locale}/gioi-thieu`: centered hero
text (label, serif H1, story paragraph, max-width 760), workshop photos
(2-column desktop, one full-bleed mobile), the 3-number trust band (mobile
only, per mockups), three values (Tư vấn thật / Giao đúng hẹn / Đồng hành
lâu dài — centered 3-col desktop, stacked mobile), and a mobile-only navy
CTA card with working hours + Zalo button. Content comes from a seed-backed
`site_content` singleton mirroring `docs/product/partners-and-about.md`.

## Relevant Product Docs

- `docs/product/partners-and-about.md`
- `docs/product/design-system.md`
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- Hero: centered, max-width 760, label uppercase navy, serif H1 38px
  desktop / 26px mobile, story text per mockup copy.
- Photos: desktop two 280px placeholders side by side; mobile a single
  full-bleed 210px placeholder.
- Trust band: mobile only (desktop mockup `2h` has none); same numbers as
  the homepage band.
- Values: 3 columns centered desktop (max-width 900), stacked left-aligned
  mobile; serif titles.
- Mobile-only navy CTA card: serif heading "Ghé xưởng hoặc nhắn Zalo",
  hours line, Zalo button.
- Per-locale `<title>`/description; HTML contains story text (SSR proof).
- Shared TrustBand component extracted and reused by homepage + about.

## Design Notes

- Commands: none.
- Queries: `getSiteContent()` (seed singleton: story/mission per language,
  hero image URL).
- API: none.
- Tables: seed mirroring `site_content` singleton.
- Domain rules: EN falls back to VI.
- UI surfaces: `/[locale]/gioi-thieu`, shared TrustBand.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Covered by existing i18n fallback tests (no new domain logic) |
| Integration | `npm run build` passes |
| E2E | curl: HTML contains H1, story text, 3 value titles; EN variant renders |
| Platform | Visual check at 390px and 1200px against `2h`/`3b` |
| Release | Deferred |

## Harness Delta

TrustBand extracted into a shared component (homepage + about mobile).

## Evidence

2026-07-08:

- Unit: covered by existing i18n fallback tests; suite 29/29 pass.
- Integration: `npm run build` pass; `/vi/gioi-thieu` + `/en/gioi-thieu`
  prerender (SSG).
- E2E (curl): HTML contains H1, story text, all 3 value titles, mobile CTA
  card heading; EN variant renders.
- Platform: screenshots 390/1200 match `2h`/`3b` (centered hero max-760,
  two photos desktop / one full-bleed mobile, trust band mobile only,
  3 values, navy CTA card mobile only).
