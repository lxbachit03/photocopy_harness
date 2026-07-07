# US-003 Product Detail Page

Intake: #3. Epic: E02 (SPEC Phase 1, US-1.2 + spec table from US-3.3 +
related/CTA layout from US-5.2/US-5.3 as rendered in the final mockups).
Mockups: `2a` (desktop), `1b` (mobile).

## Status

implemented

## Lane

normal

## Product Contract

Each published product has an SEO-friendly detail URL
(`/{locale}/san-pham/<slug>`) showing breadcrumb, category label, serif H1,
short description, image gallery, a spec table rendered from the product
type's `spec_schema`, block content, related products of the same type, and
the Zalo quote CTA (inline on desktop, sticky bottom on mobile). VI and EN
variants of the same product interlink.

## Relevant Product Docs

- `docs/product/catalog.md`
- `docs/product/design-system.md`
- `docs/product/page-builder.md` (render side only)
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- URL uses the product slug; unknown slug or non-published product → 404.
- Gallery: desktop main image + 86×64 thumbnails (active outline 2px navy,
  "+N" overflow cell); mobile full-bleed 300px with "1 / 5" counter pill.
  (Lightbox itself is E06 scope.)
- Spec table renders the type's `spec_schema` fields with values; 2-column
  grid of white bordered cells radius 12px, last field spans 2 columns;
  visually separate from block content.
- Block content renders server-side from `content_blocks_*` (subset renderer
  for seeded block types; full builder is E04).
- Related products: same type, excludes current, max 4, published only.
- Zalo CTA: desktop inline pill h54 + round call button + trust line; mobile
  sticky bottom bar with paper gradient above.
- `<title>` and meta description from product fields, per locale; raw HTML
  contains name, specs, and block text (SSR proof).

## Design Notes

- Commands: none.
- Queries: `getProductBySlug(slug, locale)`, `getRelatedProducts(product)`.
- API: none.
- Tables: same seed data as US-002.
- Domain rules: visibility filter; EN falls back to VI per field.
- UI surfaces: `/[locale]/san-pham/[slug]`, Gallery, SpecTable,
  BlockRenderer (render-only), RelatedProducts, ZaloCta.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Spec-table mapping from schema + values; block renderer per type |
| Integration | `npm run build` passes with dynamic slug routes |
| E2E | curl: detail HTML contains name/specs/blocks; unknown slug 404; draft slug 404 |
| Platform | Visual check at 390px and 1200px against mockups `2a`/`1b` |
| Release | Deferred |

## Harness Delta

Learned: a parent segment's `loading.tsx` (Next 16) starts streaming before
`notFound()` runs, so nested pages return HTTP 200 instead of 404. The
listing skeleton was moved into a `(danh-sach)` route group so the detail
route stays outside the Suspense boundary and can set a real 404 status.

## Evidence

2026-07-08:

- Unit: `npm test` — 19/19 pass (adds `specs.test.ts`: schema→row mapping,
  label locale fallback, missing-value skip; `block-renderer.test.tsx`: all
  6 block types render, unknown type skipped with warning).
- Integration: `npm run build` pass with dynamic `/[locale]/san-pham/[slug]`.
- E2E (curl against `npm start`): detail HTML contains name, all 5 spec
  values, block heading/quote text, related product, Zalo CTA + tel link;
  unknown slug → 404; draft slug → 404; EN title from product fields; EN
  blocks fall back to VI; listing `?cat=` regression still passes.
- Platform: headless-Chromium screenshots at 390px and 1200px match mockups
  `1b`/`2a` (full-bleed mobile gallery + "1 / 5" pill + sticky bottom CTA
  with paper gradient; desktop main image + 4 thumbs + "+1" overflow cell
  with navy active outline, 2-col spec grid with spanning last row, inline
  CTA pill h54 + round call button + trust line).
