# US-009 Technical SEO: Sitemap, Robots, Hreflang, Open Graph, Product JSON-LD

Intake: #6. Epic: E06 (SPEC Phase 5, US-5.4). SEO is a launch requirement
(`docs/product/i18n-seo.md`).

## Status

implemented

## Lane

normal

## Product Contract

Crawlers get the full technical-SEO surface: `sitemap.xml` listing every
public URL in both languages (published, non-deleted content only), a valid
`robots.txt`, `hreflang` alternate links on every public page pairing the
VI/EN variants (products pair via their slug pair), Open Graph tags on all
public pages, and schema.org `Product` JSON-LD embedded on each product
detail page. Per-page, per-language `<title>`/meta description stay intact.

## Relevant Product Docs

- `docs/product/i18n-seo.md` (primary contract)
- `docs/product/catalog.md` (product fields feeding JSON-LD/OG)
- `docs/product/overview.md` (sitemap)

## Acceptance Criteria

- `/sitemap.xml` lists all published public URLs for both `/vi` and `/en`
  (home, listing, product details, blog list/details, about, partners);
  drafts and deleted content are absent.
- `/robots.txt` is valid and references the sitemap.
- Every public page emits `hreflang` alternates linking its VI/EN pair
  (including `x-default`); product pages pair via VI/EN slugs.
- Open Graph tags (title, description, type, url, image where available) on
  all public pages, per locale.
- Product detail pages embed valid schema.org `Product` JSON-LD (name,
  description, image) that parses as JSON and matches the rendered product.
- Existing per-locale titles/descriptions unchanged (no regression on prior
  story proofs).

## Design Notes

- Commands: none.
- Queries: existing published-only data-access queries reused for sitemap
  entries.
- API: `app/sitemap.ts` + `app/robots.ts` (Next.js metadata routes);
  `alternates`/`openGraph` via `generateMetadata`; JSON-LD via a
  `<script type="application/ld+json">` built server-side.
- Tables: none.
- Domain rules: published + non-deleted only, same as all public queries.
- UI surfaces: all public routes under `/[locale]`; no visual changes.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Sitemap entry builder (locale pairs, draft exclusion); JSON-LD mapping from product fields |
| Integration | `npm run build` passes; sitemap/robots routes emitted |
| E2E | curl: sitemap has all published URLs in both locales and no draft slug; robots valid; hreflang pair + og: tags on each page type; JSON-LD parses with correct name |
| Platform | View-source check: tags present in SSR HTML, not client-injected |
| Release | Deploy-time launch checklist (human): Search Console verify + sitemap submit; Lighthouse/PageSpeed Core Web Vitals "Good" |

## Harness Delta

None.

## Evidence

2026-07-10:

- Unit: `npm test` 42/42 pass (13 new in `src/lib/seo.test.ts`: alternates
  helper, OG helper, sitemap builder incl. draft/unpublished exclusion,
  Product JSON-LD mapping + VI fallback, `<` escaping).
- Integration: `npm run lint` + `npm run build` pass; `/robots.txt` and
  `/sitemap.xml` emitted as static routes.
- E2E (curl against `npm start`): sitemap has 17 URLs (5 static + 8
  published products + 4 published posts) each with vi/en/x-default
  `xhtml:link` alternates; draft slug absent; robots.txt valid and points at
  the sitemap; canonical + 3 hreflang links + og:title/description/url/
  site_name/locale/type on home, listing, product detail, blog list/detail
  (og:type=article), about, partners, in both locales; Product JSON-LD
  parses with correct name/url per locale and EN falls back to VI.
- Platform: tags confirmed in SSR HTML via curl (view-source equivalent);
  existing `<title>` output unchanged on all six page types; draft product
  still 404.
- Release: deferred to deploy — set `NEXT_PUBLIC_SITE_URL` to the production
  origin, verify domain in Search Console, submit sitemap, run Lighthouse.
