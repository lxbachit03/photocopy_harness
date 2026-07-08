# US-004 Homepage

Intake: #4. Epic: E02 (SPEC sitemap "Trang chủ"; the SPEC phases never
assigned the homepage to a story — gap found and resolved 2026-07-08).
Mockups: `2d` (desktop), `2e` (mobile).

## Status

implemented

## Lane

normal

## Product Contract

Visitors landing on `/{locale}` see the full marketing homepage per mockups
`2d`/`2e`: hero (label, serif H1, description, prominent Zalo CTA + secondary
"Xem sản phẩm"), trust band with 3 numbers, featured products (from the
`featured` flag, published only), category cards linking to the filtered
listing, a **customers/partners logo carousel** (human-requested addition on
2026-07-08, not in the mockup), and the navy CTA band. Server-rendered, per
locale, EN falls back to VI.

The carousel is an auto-scrolling loop of partner logos (10 seeded sample
partners with placeholder SVG wordmark logos), pausable on hover and under
`prefers-reduced-motion`. Data comes from a `partners` data-access layer
mirroring `docs/product/partners-and-about.md` so the Supabase swap stays
bounded; the full partners page remains E05 scope.

## Relevant Product Docs

- `docs/product/overview.md`
- `docs/product/catalog.md`
- `docs/product/partners-and-about.md`
- `docs/product/design-system.md`
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- Hero per mockup: desktop 2 columns (text left, full-bleed image right,
  min-h 420px); mobile image-first 230px then text, buttons stacked; the one
  prominent Zalo CTA on the screen.
- Trust band: 3 cells separated by `line` borders — 20 năm / 200+ / 24h
  (serif numbers 34px desktop, 20px mobile). "200+" stays placeholder until
  the owner confirms the real figure (human checklist).
- Featured products: only `featured && published && !deleted`; 3 columns
  desktop / 2 mobile; "Tất cả sản phẩm →" links to the listing.
- Categories: 6 white cards (radius 12) linking to `?cat=<type>`; 6 columns
  desktop; hidden on mobile per mockup `2e`.
- Partner carousel: 10 partners ordered by `sort_order`, logos rendered from
  `logo_url` (sample SVGs); loops seamlessly; pauses on hover and with
  `prefers-reduced-motion`; partner names present in HTML (SSR/a11y).
- CTA band: navy card radius 12 — serif white heading, `#AEBDD4` description,
  Zalo button "Nhắn Zalo ngay"; desktop row, mobile centered column.
- Per-locale `<title>`/description (already in layout); homepage HTML source
  contains featured product names and partner names (SSR proof).

## Design Notes

- Commands: none (read-only page).
- Queries: `getFeaturedProducts(limit)`, `getPartners()`, `getProductTypes()`.
- API: none.
- Tables: seed mirroring `partners` (id, name, logo_url, description_vi/_en,
  sort_order) plus existing catalog seed.
- Domain rules: catalog visibility filter reused; partners have no
  draft/published state in the model — all seeded partners render.
- UI surfaces: `/[locale]` page, PartnerCarousel (CSS marquee, no client JS),
  category cards, featured grid reusing ProductCard.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | `getFeaturedProducts` visibility+flag filter; `getPartners` ordering |
| Integration | `npm run build` passes; `/vi` + `/en` prerender (SSG) |
| E2E | curl: homepage HTML contains hero H1, featured names (draft/non-featured absent), 10 partner names, category links with `?cat=` |
| Platform | Visual check at 390px and 1200px against mockups `2d`/`2e` + carousel |
| Release | Deferred |

## Harness Delta

None yet.

## Human Checklist

- [ ] Replace the "200+" trust-band figure with the real number.
- [ ] Replace the 10 sample partners/logos with the real client list.

## Evidence

2026-07-08:

- Unit: `npm test` — 22/22 pass (adds `getFeaturedProducts` featured+published
  filter and `getPartners` ordering/seed-count tests).
- Integration: `npm run build` pass; `/vi` + `/en` prerender (SSG).
- E2E (curl against `npm start`): 13/13 — hero H1, trust-band numbers, all 3
  featured names present while non-featured and draft products are absent,
  category links carry `?cat=`, all 10 partner names in SSR HTML, marquee
  class present, CTA band copy, EN hero + EN carousel heading, root 308 → /vi.
2026-07-08 (carousel fix, intervention #2 — human reported the loop frozen):

- Cause: `prefers-reduced-motion` paused the marquee at position 0 forever
  (the reporter's machine has Reduce Motion on), hiding most logos; the
  -50% loop also had a 24px seam because copy gaps weren't in the period.
- Fix verified in real Chromium via playwright-core: normal mode
  `playState=running`, transform advances, `copy width == track/2` exactly
  (seamless); with `reducedMotion: reduce` the animation is `none`, the
  duplicate copy is `display:none`, and all 10 logos render as a static
  wrapped grid. `npm test` 22/22; lint + build pass.

- Platform: headless-Chromium screenshots at 390px and 1200px match mockups
  `2d`/`2e` (desktop hero 2-col with full-bleed image, trust band, featured
  3-col, 6 category cards, navy CTA band; mobile image-first hero, stacked
  CTAs, compact trust band, featured 2-col, centered CTA band; carousel with
  grayscale logos and edge fade in both).
