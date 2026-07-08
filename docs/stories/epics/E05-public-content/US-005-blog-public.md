# US-005 Public Blog List and Detail

Intake: #5. Epic: E05 (SPEC Phase 4 render side of US-4.1; editor/admin is
E03/E04 scope). Mockups: `2f` (list desktop), `3a` (list mobile), `2g`
(detail mobile; desktop = 720px centered column).

## Status

implemented

## Lane

normal

## Product Contract

Visitors read printing-knowledge articles at `/{locale}/blog` and
`/{locale}/blog/<slug>`. The list shows the newest published post as a large
featured block plus a grid of the rest, filterable by category chips
(`?cat=`, single-select, like the product listing). The detail page renders
meta line (category · date · read time), serif H1, full-bleed cover, the
shared block-renderer body, and a consultation CTA card with a small Zalo
button. Posts with `published_at = null` are invisible everywhere and their
slugs 404. Slugs are per-language with EN falling back to VI. Data comes
from a seed-backed `posts` layer mirroring `docs/product/blog.md`.

## Relevant Product Docs

- `docs/product/blog.md`
- `docs/product/page-builder.md`
- `docs/product/design-system.md`
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- List: label + serif H1 "Kiến thức in ấn"; featured post 2-col desktop /
  image-first mobile with "Đọc tiếp →"; grid 3-col desktop; mobile rows
  (text left, 96×72 thumb right, border-top separators).
- Category chips single-select via `?cat=`; active chip navy.
- Newest `published_at` first; unpublished posts absent from list and 404 on
  detail.
- Detail: meta "category · dd/mm/yyyy · N phút đọc" (read time derived from
  block text), H1, full-bleed cover, body via shared BlockRenderer, CTA card
  (white, bordered, small Zalo button); desktop centered 720px column.
- Per-language `<title>`/meta description from post meta fields, EN falls
  back to VI (slugs included).
- Raw HTML contains titles and body text (SSR proof).
- Pagination deferred while seed content is small (noted for the admin epic);
  mobile "Xem thêm bài viết" button appears only when more posts exist than
  shown.

## Design Notes

- Commands: none.
- Queries: `getPosts({ cat })`, `getPostBySlug(slug, locale)`,
  `getPostCategories()`, `readMinutes(blocks)`.
- API: none.
- Tables: seed mirroring `posts` (per-language slugs/titles/meta, category,
  cover, block content, `published_at` nullable).
- Domain rules: `published_at IS NULL` → hidden + 404; newest first; EN
  falls back to VI per field.
- UI surfaces: `/[locale]/blog`, `/[locale]/blog/[slug]`, category chips,
  featured block, post rows/grid, CTA card. Reuses BlockRenderer.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Published filter, ordering, slug lookup with EN→VI fallback, category filter, read-time calc |
| Integration | `npm run build` passes with `/[locale]/blog/[slug]` |
| E2E | curl: list has post titles, draft absent; `?cat=` filters; detail has title/body/meta; draft + unknown slug 404 |
| Platform | Visual check at 390px and 1200px against `2f`/`3a`/`2g` |
| Release | Deferred |

## Harness Delta

FilterChips generalized (items + basePath) so product listing and blog share
one chip component; product listing regression covered in E2E.

## Evidence

2026-07-08:

- Unit: `npm test` — 29/29 pass (adds blog queries: published filter +
  ordering, category filter, slug lookup incl. draft-hidden, read-time,
  dd/mm/yyyy date format).
- Integration: `npm run build` pass with `/[locale]/blog` and
  `/[locale]/blog/[slug]`.
- E2E (curl): list shows 4 published titles, draft absent; `?cat=chat-lieu`
  filters; detail HTML has body heading + "phút đọc" meta + CTA card;
  unknown and draft slugs 404; EN list renders; product-listing chips still
  work after the FilterChips refactor.
- Platform: screenshots 390/1200 match `2f`/`3a`/`2g` (featured 2-col +
  3-col grid desktop; mobile rows with 96×72 right thumbs; detail meta line,
  full-bleed cover, serif H2 + centered italic quote, white CTA card).
