# US-010 Thiệp mời product with real CDN images + site favicon

## Status

implemented

## Lane

normal

## Product Contract

The catalog gains a real "Thiệp mời" (invitation cards) product seeded with two
genuine photos of a printed job (Sa Đéc Tết invitation), served from the R2 CDN
(`cdn.photohoangdung.website`) as WebP. Product cards on the listing/homepage
render the first product image when one exists (striped placeholder remains
the empty-state). The site serves the shop favicon from the SVG logo instead
of the default Next.js icon.

## Relevant Product Docs

- `docs/product/catalog.md`

## Acceptance Criteria

- A `thiep-moi` product type and one published "Thiệp mời" product exist in
  the seed with 2 images pointing at `https://cdn.photohoangdung.website/*.webp`.
- Both images render in the product detail gallery and lightbox; the first
  renders on the product card in listing and category-filtered views.
- Products without images keep the striped placeholder on cards (no regression).
- `next/image` is allowed to optimize images from `cdn.photohoangdung.website`
  via `images.remotePatterns`.
- The browser tab shows the shop logo (SVG icon via the app icon file
  convention); `favicon.ico` remains as fallback.
- Sitemap includes the new product URL in both locales; existing SEO tests
  updated for the new counts.

## Design Notes

- Commands: none (seed data only until Supabase swap in E03).
- Queries: existing catalog queries pick the product up automatically.
- API: none.
- Tables: seed mirrors `product_types` / `products` / `product_images` shapes.
- Domain rules: image `url` non-empty ⇒ render `next/image`; empty ⇒ placeholder.
- UI surfaces: product card, product detail gallery, lightbox, browser tab icon.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | catalog query tests cover the new product; card renders image vs placeholder |
| Integration | build passes with remotePatterns; sitemap/SEO tests updated and green |
| E2E | curl: listing HTML contains CDN image URL + new product name; detail gallery shows both images; icon link tag present |
| Platform | screenshots 390/1200 of listing card + detail gallery |
| Release | n/a (deploys with next Vercel push) |

## Harness Delta

None. Intake #8. AGENTS.md references `.codex/skills/harness-intake-griller/`
which does not exist in the repo — flagged to the human separately.

## Evidence

- `npm test` 53/53 (2 new ProductCard tests: CDN cover image vs striped
  placeholder); `npm run lint` and `npm run build` pass; build emits `/icon.svg`.
- Images live on CDN: `sadec_1.webp` (136 KB) and `sadec_2.webp` (101 KB,
  converted from 2 MB PNGs via `scripts/upload-r2.mjs`), both HTTP 200
  `image/webp` on `cdn.photohoangdung.website`.
- curl against `next start`: listing HTML contains the product name and
  `sadec_1.webp` srcset; `?cat=thiep-moi` filters to it; detail HTML contains
  both images; EN page falls back correctly; sitemap has 4 `thiep-moi-su-kien`
  entries (vi+en × hreflang); `<link rel="icon" ... image/svg+xml sizes="any">`
  present alongside the `favicon.ico` fallback.
- `/_next/image?url=https%3A%2F%2Fcdn...sadec_1.webp` returns 200 `image/webp`
  (remotePatterns verified through the optimizer).
- Screenshots at 390 (listing card with real cover) and 1200 (detail gallery,
  counter 1/2, thumbs) verified visually.
