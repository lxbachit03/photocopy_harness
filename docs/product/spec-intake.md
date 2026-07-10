# Spec Intake

Date: 2026-07-07

Intake record: #1 (`scripts/bin/harness-cli query intakes`).

## Source

- User prompt: start intake for the provided project spec.
- Attached file: `SPEC.md` (Website Catalog Ấn Phẩm, v1.0, Vietnamese).
- External reference: `design_handoff_hoang_dung_website/README.md` and
  `design_handoff_hoang_dung_website/Thiết kế UI - Hoàng Dung.dc.html`
  (high-fidelity HTML mockup, the pixel-perfect UI contract).

## Project Summary

A bilingual (VI/EN) catalog website for "Photocopy Hoàng Dung", a family print
shop in Vietnam (business cards, catalogues, flyers, paper boxes, paper bags,
labels). Visitors browse products by print type, view spec tables and free-form
descriptions, and contact via Zalo (no forms, no email). A two-person team
manages content through an admin area with SUPER_ADMIN/ADMIN roles enforced by
Postgres RLS. SEO (SSR/SSG, hreflang, sitemap, structured data) is mandatory.
Target running cost is ~$0/month on free tiers.

Stack: Next.js (App Router) + Supabase (Postgres, Auth, RLS) + Cloudflare R2 +
Vercel. See decisions 0008–0010 for confirmed stack and spec-conflict
resolutions.

## Candidate Product Docs

| File | Purpose | Source sections |
| --- | --- | --- |
| `docs/product/overview.md` | Business goals, constraints, stack, sitemap, contact behavior, NFRs | SPEC 1, 2, 5, 7 |
| `docs/product/catalog.md` | Product types, products, images, listing/detail/search/related behavior | SPEC 3, 6 (US-1.x, US-2.2, US-2.3, US-3.3, US-5.1, US-5.2) |
| `docs/product/page-builder.md` | Custom 6-block builder, JSON shape, SSR rendering, default layouts | SPEC 6 (US-3.1, US-3.2), handoff §7 |
| `docs/product/blog.md` | Posts, shared block body, publishing, pagination | SPEC 3, 6 (US-4.1), handoff §4 |
| `docs/product/partners-and-about.md` | Partners grid and About page content | SPEC 3, 6 (US-4.2, US-4.3), handoff §5–6 |
| `docs/product/permissions.md` | Auth, roles, RBAC matrix, RLS enforcement | SPEC 3, 4, 6 (US-2.1) |
| `docs/product/i18n-seo.md` | Bilingual routing, hreflang, sitemap, metadata, structured data | SPEC 6 (US-0.1, US-1.3, US-5.4), 7 |
| `docs/product/design-system.md` | Design tokens, shared components, mockup as UI contract | SPEC 8, handoff README |

## Candidate Epics

| Epic | Description | Status |
| --- | --- | --- |
| E01 | Infrastructure and i18n scaffold (SPEC Phase 0) | implemented (US-001) |
| E02 | Public catalog MVP: listing, detail, base SEO (SPEC Phase 1) | implemented (US-002–004) |
| E03 | Admin, auth, and RBAC (SPEC Phase 2) — high-risk lane expected | unsliced |
| E04 | Page builder and dynamic specs (SPEC Phase 3) | unsliced |
| E05 | Blog, About, Partners content (SPEC Phase 4) | implemented (US-005–007) |
| E06 | Visitor experience and full SEO: lightbox, related, Zalo CTA, structured data (SPEC Phase 5) | sliced (intake #6: US-008 lightbox+QR, US-009 technical SEO; US-5.2 related already shipped in US-003) |

## Architecture Questions

- Runtime stack: Next.js App Router (TypeScript, Tailwind CSS), decided.
- Product surfaces: public browser site (mobile-first) + admin browser area.
- Storage: Supabase Postgres; images on Cloudflare R2 behind a custom CDN
  domain.
- External providers: Supabase (auth + data), Cloudflare R2 (storage), Vercel
  (hosting), Zalo (deep link only, no API integration).
- Deployment target: Vercel free tier with customer domain.
- Security model: Supabase Auth email/password; RBAC enforced with RLS at the
  database layer; R2 bucket public read for images only.

## Validation Shape

| Layer | Expected proof |
| --- | --- |
| Unit | Block renderer mapping, spec-schema form generation, i18n fallback helpers |
| Integration | Supabase queries respect RLS per role; publish/soft-delete filters; R2 upload URL flow |
| E2E | Browse → filter → detail → Zalo CTA; admin login → CRUD product → publish; language switch |
| Platform | Responsive 390px/1200px against mockup; SSR HTML contains content (view-source check) |
| Release | Lighthouse/Core Web Vitals "Good"; sitemap/hreflang/robots validity; Search Console submit |

## Open Decisions

- None blocking. Resolved at intake (human-confirmed, 2026-07-07):
  - Page builder: custom locked 6-block builder, not Puck (decision 0009).
  - Spec table: dynamic `spec_schema` per product type; the 5 mockup fields are
    the default schema (decision 0010).
  - Blog editor: shares the block builder, not Tiptap (decision 0009).
- Deferred to implementation: exact i18n library (next-intl vs custom routing);
  the "200+" trust number is a placeholder pending the real figure from the
  owner.

## First Story Candidates

- E01: repo scaffold (Next.js + Tailwind + tokens), i18n routing `/vi` `/en`
  with default redirect to `/vi`, Vercel deploy, Supabase and R2 wiring.
- E02: product listing page (filter chips, search, skeleton, empty state),
  product detail page (gallery, spec table, Zalo CTA), base SEO tags.

## Harness Delta

- `docs/product/README.md` referenced a non-existent
  `symphony-web-ui-controller.md`; fixed during this intake.
- `AGENTS.md` references `.codex/skills/harness-intake-griller/SKILL.md`,
  which does not exist in this repo; recorded as a backlog item.
