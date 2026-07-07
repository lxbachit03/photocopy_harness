# Blog

Bilingual blog/news to support SEO. Post bodies use the shared block builder
(decision 0009), not Tiptap.

## Data Model — `posts`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| slug_vi / slug_en | text | Per-language slugs |
| title_vi / title_en | text | |
| category | text | Displayed as chip; used for list filtering |
| cover_image_url | text | R2 |
| content_vi / content_en | jsonb | Block array (see `page-builder.md`) |
| meta_title_vi/_en, meta_description_vi/_en | text | Per-language SEO |
| published_at | timestamp? | `null` = unpublished |
| created_by | uuid | FK → admin_users |

## Publishing Rules

- `published_at IS NULL` → not visible anywhere public (list, detail, sitemap,
  home).
- List is paginated, newest `published_at` first.

## Public Pages

- List (mockups `2f`, `3a`): one large featured post (2-column on desktop,
  image-first on mobile) + grid of 3 columns desktop / horizontal rows mobile
  (text left, 96×72 thumb right). Category chips like the product listing.
  "Xem thêm bài viết" secondary button on mobile.
- Detail (mockup `2g`): meta line "category · date · X phút đọc" → serif H1 →
  full-bleed cover → block body (paragraph 14px lh 1.85, serif H2, centered
  serif-italic quotes) → consultation CTA card with small Zalo button.
  Desktop: 720px centered column.

## Admin

Same list template as products/partners (mockup `2l`): search, "+ Viết bài
mới", table with thumb + title + "VI ✓ · EN ✓" line (missing EN shown in
danger color), category, updated date, status badge, edit/delete actions.
Empty state per mockup.
