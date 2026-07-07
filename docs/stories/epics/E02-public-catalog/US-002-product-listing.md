# US-002 Product Listing Page

Intake: #3. Epic: E02 (SPEC Phase 1, US-1.1). Mockups: `2b` (desktop), `2c`
(mobile + skeleton + empty state).

## Status

implemented

## Lane

normal

## Product Contract

Visitors browse published products at `/{locale}/san-pham`, filter by product
type via single-select chips, and search by name in either language. The page
is server-rendered with full content in the HTML source. Search and filter
state live in query params (`?q=&cat=`) so URLs are shareable. Skeleton cards
show while loading; an empty state with a small Zalo CTA shows when nothing
matches.

Data comes from a thin data-access layer whose types mirror
`docs/product/catalog.md`; a local seed dataset stands in for Supabase until
the owner provisions it (US-001 human checklist).

## Relevant Product Docs

- `docs/product/catalog.md`
- `docs/product/design-system.md`
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- Only `published`, non-deleted products render; drafts never appear.
- Chip filter is single-select by product type; active chip = navy bg, white
  text; horizontal scroll on mobile.
- Search matches VI and EN names, debounced client input, state in `?q=`.
- Grid: 4 columns desktop (gap 24px), 2 columns mobile (gap 14px);
  ProductCard per design system (image radius 2px, uppercase category label,
  serif name, faint meta line).
- Raw HTML response contains product names (SSR proof).
- Skeleton matches real card proportions; empty state matches mockup `2c`
  copy with small Zalo button.
- Per-locale `<title>` and meta description.
- Shared public Header and Footer built per design system and reused by all
  public pages.

## Design Notes

- Commands: none (read-only page).
- Queries: `getProductTypes()`, `getProducts({ locale, q, cat })`,
  server-side.
- API: none (server components; search updates query params).
- Tables: seed data mirroring `product_types`, `products`, `product_images`.
- Domain rules: visibility filter (`status='published' && !deleted_at`);
  EN name falls back to VI.
- UI surfaces: `/[locale]/san-pham` route, Header, Footer, ProductCard,
  filter chips, search input, skeleton, empty state.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Visibility filter and search matching in the data layer |
| Integration | `npm run build` passes; listing prerenders/renders server-side |
| E2E | curl: HTML contains seeded product names; `?cat=` filters; `?q=` filters; draft product absent |
| Platform | Visual check at 390px and 1200px against mockups `2b`/`2c` |
| Release | Deferred |

## Harness Delta

None yet.

## Evidence

2026-07-08:

- Unit: `npm test` — 9/9 pass (`src/lib/catalog/queries.test.ts`: visibility
  filter, diacritic-insensitive VI/EN search, cat filter).
- Integration: `npm run build` pass; `/[locale]/san-pham` server-rendered
  (dynamic), `/vi` + `/en` SSG.
- E2E (curl against `npm start`): listing HTML contains seeded names
  (Danh thiếp ép kim, Catalogue A4 keo gáy, Túi giấy kraft quai xoắn, Tem
  nhãn decal bế sẵn); draft "Lịch Tết" absent; `?cat=danh-thiep` → only the
  2 business-card products; `?q=catalogue` → catalogue only; per-locale
  `<title>` VI/EN; empty state copy present for `?q=zzzz`.
- Platform: headless-Chromium screenshots at 390px and 1200px match mockups
  `2b`/`2c` (H1 serif + count, search pill, single-select chips with navy
  active state, 4-col/2-col grid, empty state with small Zalo CTA).
