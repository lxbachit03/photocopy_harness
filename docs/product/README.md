# Product Docs

This directory is intentionally generic and mostly empty in Harness v0.

When a user provides a project spec, derive smaller product contract files here
instead of keeping one large spec as the living plan. Name files by the product
domains that actually exist in that spec, for example `overview.md`,
`billing.md`, `workflows.md`, `permissions.md`, or `api-conventions.md`.

Do not create domain files before the spec just to fill the folder. Empty
structure is healthier than fake product truth.

## Current Product Contracts

Derived from `SPEC.md` (Photocopy Hoàng Dung catalog website) on 2026-07-07;
see `spec-intake.md` for the decomposition record.

- `overview.md` - Business goals, constraints, stack, sitemap, contact
  behavior, non-functional requirements.
- `catalog.md` - Product types, products, images, listing/detail behavior.
- `page-builder.md` - Custom locked 6-block content builder.
- `blog.md` - Bilingual blog with shared block bodies.
- `partners-and-about.md` - Partners grid and About page content.
- `permissions.md` - Auth, RBAC matrix, RLS enforcement (hard gate).
- `i18n-seo.md` - Bilingual routing and technical SEO requirements.
- `design-system.md` - Design tokens and pointer to the UI mockup contract.

## Update Rule

When behavior changes:

1. Update the affected product doc.
2. Update or create the story packet.
3. Update durable proof status with `scripts/bin/harness-cli story add` or
   `scripts/bin/harness-cli story update`.
4. Record a decision if the change affects architecture, scope, risk, or a
   previously settled product rule.
