# Catalog

Product types, products, images, and the public browse/detail experience.

## Data Model

"Category" and "product type" are one concept: `product_types`. Each type both
groups products and defines their spec fields and default block layout.

### `product_types`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| slug | text | URL-safe, unique |
| name_vi / name_en | text | Display names |
| spec_schema | jsonb | Field definitions: name, label VI/EN, kind (text/number/select), options |
| default_layout_template | jsonb | Default block layout for new products of this type |
| created_at | timestamp | |

The default `spec_schema` for the initial types is the 5 mockup fields: Khổ
giấy (size), Chất liệu (material), Định lượng gsm (number), Cán màng
(lamination, select), Số lượng tối thiểu (moq). See decision 0010.

### `products`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| product_type_id | uuid | FK → product_types |
| slug | text | SEO-friendly, unique |
| name_vi / name_en | text | |
| short_description_vi / _en | text | Listing card + SEO meta |
| specs | jsonb | Values keyed to the type's `spec_schema` |
| content_blocks_vi / _en | jsonb | Block array (see `page-builder.md`) |
| featured | boolean | Shown in the home "featured" section |
| status | enum | `draft` / `published` |
| deleted_at | timestamp? | Soft delete |
| created_by / updated_by | uuid | FK → admin_users (audit) |
| created_at / updated_at | timestamp | |

### `product_images`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| product_id | uuid | FK → products |
| url | text | Cloudflare R2 URL |
| alt_text_vi / _en | text | Image SEO |
| sort_order | int | Gallery order |

## Visibility Rules

A product is publicly visible only when `status = 'published'` and
`deleted_at IS NULL`. Draft and soft-deleted products never appear on any
public surface (listing, detail, search, related, sitemap, home).

ADMIN delete = soft delete (`deleted_at` set). Permanent delete is
SUPER_ADMIN-only. See `permissions.md`.

## Listing Page

- H1 + visible product count; server-rendered (SSR/SSG).
- Search box filters by product name, VI and EN; debounced; state kept in
  query params `?q=&cat=` so URLs are shareable.
- Filter chips: single-select by product type; horizontal scroll on mobile.
- Grid: 4 columns desktop (gap 24), 2 columns mobile (gap 14).
- Skeleton cards while loading; empty state with small Zalo CTA when no
  results (copy per mockup `2c`).
- Pagination with round buttons on desktop.

## Detail Page

The most important screen (mockups `2a` desktop, `1b` mobile).

- URL: SEO slug, e.g. `/vi/san-pham/danh-thiep-cao-cap`; VI/EN variants link
  to the same product (see `i18n-seo.md`).
- Breadcrumb, category label, H1, short description.
- Gallery: desktop main image + thumbnail row ("+N" overflow cell); mobile
  full-bleed swipeable with "1 / 5" counter. Click/tap opens the lightbox
  (design-system.md §Lightbox). Ordered by `sort_order`.
- Spec table: renders the type's `spec_schema` fields with actual values from
  `specs`; 2-column grid of bordered cells, last field spans both columns.
  Visually separate from the block content below.
- Block content (`content_blocks_*`) rendered server-side (see
  `page-builder.md`).
- Related products: same `product_type_id`, excluding the current product,
  max N items, published and not deleted only. Desktop 4-column grid; mobile
  horizontal scroll or 2-column grid.
- Zalo CTA: desktop inline pill + round call button + trust line; mobile
  sticky bottom bar.
