# i18n and SEO

Bilingual routing and technical SEO. SEO is a launch requirement, not a
nice-to-have: all public content must be server-rendered.

## i18n

- Route prefixes `/vi` and `/en`; root redirects to `/vi`.
- Vietnamese is the source language. English content arrives later: structure
  every content type bilingually now and **fall back to VI** when an EN field
  is empty.
- Language toggle "VI / EN" in the header switches to the same page in the
  other language (products link their VI/EN slug pair).
- Admin shows translation status per item ("VI ✓ · EN ✗", missing EN in
  danger color) and a dashboard stat card counting items missing EN.
- Library choice (next-intl vs custom App Router segments) is an
  implementation decision for the E01 story.

## Technical SEO Requirements

- SSR/SSG for every public page; the HTML source must contain the full main
  content without client-side rendering.
- `hreflang` tags linking each VI/EN page pair.
- `sitemap.xml` listing all URLs in both languages (published, non-deleted
  content only).
- Valid `robots.txt`.
- Per-page, per-language `<title>` and meta description (products use
  `short_description_*`; posts use their meta fields).
- Structured data: schema.org `Product` JSON-LD on each product detail page.
- Open Graph tags on all public pages.
- Images through `next/image` with meaningful `alt_text_*`.

## Launch Checklist (Phase 5)

- Domain verified in Google Search Console; sitemap submitted.
- Core Web Vitals "Good" via Lighthouse/PageSpeed.
