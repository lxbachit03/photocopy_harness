# Partners and About

## Partners

### Data Model — `partners`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| name | text | |
| logo_url | text | R2 |
| description_vi / _en | text | Short "printed project" description |
| sort_order | int | Grid order |

### Homepage Logo Carousel (US-004, added 2026-07-08)

The homepage "customers" section is an auto-scrolling carousel of partner
logos (human-requested addition; not in mockup `2d`). It renders partners in
`sort_order`, pauses on hover and under `prefers-reduced-motion`, and keeps
partner names in the SSR HTML. Ten sample partners with placeholder SVG
wordmark logos (`src/frontend/public/partners/`) stand in until the owner
provides the real client list — same checklist item as the "200+" trust-band
figure.

### Public Page (mockups `2i`, `3c`)

- Serif H1 ("200+ doanh nghiệp đã tin tưởng" — the number is a placeholder
  until the owner confirms the real figure).
- Card grid: 3 columns desktop, stacked mobile. Each card: logo (120×52
  placeholder box), serif name, 12.5px project description.
- Final card: dashed border + Zalo button "Bạn muốn thành đối tác tiếp theo?".

### Admin

CRUD with logo upload to R2; same list template and empty state as blog
("Chưa có đối tác nào").

## About Page

### Data Model — `site_content` (singleton, one row)

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK |
| story_vi / _en | text | Company story |
| mission_vi / _en | text | |
| hero_image_url | text | R2 |
| updated_by | uuid | FK → admin_users |

### Public Page (mockups `2h`, `3b`)

Centered hero text (max-width 760) → two workshop photos (2 columns desktop,
one full-bleed mobile) → trust band with 3 numbers → 3 values ("Tư vấn thật /
Giao đúng hẹn / Đồng hành lâu dài") → mobile adds a navy CTA card with working
hours + Zalo button.

### Admin

Edit form with preview before save; changes appear on the public page
immediately after saving. SUPER_ADMIN full CRUD; ADMIN edit-only (see
`permissions.md`).
