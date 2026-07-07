# Product Overview

Catalog website for "Photocopy Hoàng Dung", a Vietnamese family print shop
(since 2006) selling printed products: business cards, catalogues, flyers,
paper boxes, paper bags, and labels.

Source spec: `SPEC.md` (input material, decomposed 2026-07-07 — see
`docs/product/spec-intake.md`). UI contract:
`design_handoff_hoang_dung_website/` (see `docs/product/design-system.md`).

## Business Goals

- Showcase every print product type professionally.
- Attract new customers through Google search (bilingual SEO).
- Let a two-person team update all content without coding.
- Keep running cost at ~$0/month (free tiers only).

## Confirmed Constraints

| Item | Decision |
| --- | --- |
| Languages | Vietnamese + English; VI is default and fallback |
| SEO | Mandatory: SSR/SSG, sitemap, meta, hreflang, structured data |
| Domain | Customer-owned, attached to Vercel |
| Product descriptions | Custom locked 6-block page builder (decision 0009) |
| Spec tables | Dynamic `spec_schema` per product type (decision 0010) |
| Detail page | Gallery, related products, quote CTA |
| Quote contact | Zalo deep link + QR only; no forms, no email, nothing stored |
| Admin | 2 users: SUPER_ADMIN and ADMIN, RBAC via RLS |
| Layout templates | Default block layout per product type |
| Image storage | Cloudflare R2 with custom CDN subdomain |

## Stack

| Component | Technology |
| --- | --- |
| Frontend + backend logic | Next.js (App Router), TypeScript, Tailwind CSS |
| Database + auth | Supabase (Postgres, Auth, RLS) |
| File/image storage | Cloudflare R2, public read, custom domain |
| Page builder | Custom 6-block builder (JSON), drag-and-drop ordering |
| Hosting | Vercel free tier, custom domain, auto SSL |
| Contact | Zalo deep link `https://zalo.me/<phone>`, frontend only |

Recorded in `docs/decisions/0008-nextjs-supabase-r2-stack.md`.

## Sitemap

Public (each page has `/vi` and `/en` variants):

- Home
- Product listing by type (with search)
- Product detail
- Blog (list + detail)
- About
- Partners

Admin (protected, `/admin/...`):

- Login
- Dashboard
- Product types management
- Products management (block editor + dynamic spec form)
- Blog management
- Partners management
- About-page content editing
- Admin accounts (visible to SUPER_ADMIN only)

## Contact Behavior (Zalo)

- Primary CTA opens `https://zalo.me/<phone>`: new tab on desktop, Zalo app on
  mobile.
- Desktop product detail also shows a Zalo QR code to scan.
- At most one prominent Zalo CTA per screen.
- On mobile product detail, the CTA is sticky at the bottom; hidden while the
  image lightbox is open.
- No data is stored; there is no backend for contact.

## Non-Functional Requirements

| Item | Requirement |
| --- | --- |
| SEO | SSR/SSG for all public pages; no client-only rendering of main content |
| Performance | Images via `next/image` (resize, WebP/AVIF); Core Web Vitals "Good" |
| Security | RBAC enforced by RLS at the database, not only the frontend; R2 public for reads only |
| Extensibility | New product types addable via `spec_schema` without code changes |
| Cost | All infrastructure within free tiers at launch |
