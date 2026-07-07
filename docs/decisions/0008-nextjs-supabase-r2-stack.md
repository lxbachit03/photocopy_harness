# 0008 Next.js + Supabase + Cloudflare R2 Stack

Date: 2026-07-07

## Status

Accepted

## Context

The Photocopy Hoàng Dung spec (`SPEC.md`) requires bilingual SEO (SSR/SSG),
a two-person admin with database-enforced RBAC, image-heavy pages, and a
~$0/month running cost. The spec arrived with a stack proposal that needed
confirming as a durable decision before product docs and stories inherit it.

## Decision

- Next.js (App Router) with TypeScript and Tailwind CSS for frontend and
  backend logic (SSR/SSG, API routes).
- Supabase for Postgres, Auth (email/password), and RBAC via Row Level
  Security.
- Cloudflare R2 for all images, public read behind a custom CDN subdomain.
- Vercel free tier for hosting with the customer's domain.
- Zalo deep link/QR for contact — frontend only, no stored contact data.

## Alternatives Considered

1. Traditional VPS + self-managed Postgres. Rejected: violates the
   no-infrastructure-management and $0/month constraints.
2. Headless CMS (e.g. Strapi/Sanity) instead of a custom admin. Rejected:
   cannot express the locked 6-block builder and dynamic spec schema cleanly,
   and paid tiers loom at this feature set.

## Consequences

Positive:

- Entire stack fits free tiers; SEO requirements are native to Next.js.
- RLS gives a real security boundary independent of frontend code.

Tradeoffs:

- Supabase and Vercel free-tier limits must be watched as traffic grows.
- RBAC logic in RLS policies is harder to test than application code and
  needs integration proof per role.

## Follow-Up

- E01 story wires the scaffold, Supabase connection, and R2 bucket.
- Add integration tests that prove RLS policies per role (E03).
