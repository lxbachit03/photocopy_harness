# US-007 Partners Page

Intake: #5. Epic: E05 (SPEC Phase 4 render side of US-4.3; CRUD is E03/E04
scope). Mockups: `2i` (desktop), `3c` (mobile).

## Status

implemented

## Lane

normal

## Product Contract

Visitors see reference clients at `/{locale}/doi-tac`: label + serif H1
"200+ doanh nghiệp đã tin tưởng" + subtitle, then a card grid (3 columns
desktop, stacked mobile) where each card shows the partner logo, serif name,
and the printed-project description. The final card is dashed-bordered with
a small Zalo button "Bạn muốn thành đối tác tiếp theo?". Reuses the
`partners` data layer from US-004 (ordered by `sort_order`); logos are the
sample SVGs until the owner provides real ones.

## Relevant Product Docs

- `docs/product/partners-and-about.md`
- `docs/product/design-system.md`
- `docs/product/i18n-seo.md`

## Acceptance Criteria

- H1 serif with the (placeholder) "200+" figure; subtitle per mockup.
- Desktop card: white, border `line`, radius 12, logo block 120×52 then
  serif name then 12.5px description. Mobile card: logo 88×40 + name on one
  row, description below.
- All partners from the data layer render in `sort_order`.
- Final dashed card (`#C9C4BB`) with centered prompt + small Zalo button.
- Per-locale `<title>`/description; partner names and descriptions in HTML
  (SSR proof); EN description falls back to VI.

## Design Notes

- Commands: none.
- Queries: `getPartners()` (existing).
- API: none.
- Tables: existing partners seed.
- Domain rules: EN falls back to VI.
- UI surfaces: `/[locale]/doi-tac`.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Covered by existing `getPartners` tests |
| Integration | `npm run build` passes |
| E2E | curl: HTML contains all 10 partner names + a description + dashed-card prompt; EN variant renders |
| Platform | Visual check at 390px and 1200px against `2i`/`3c` |
| Release | Deferred |

## Harness Delta

None.

## Evidence

2026-07-08:

- Unit: existing `getPartners` tests; suite 29/29 pass.
- Integration: `npm run build` pass; `/vi/doi-tac` + `/en/doi-tac` prerender
  (SSG).
- E2E (curl): all 10 partner names + a project description + dashed-card
  prompt in HTML; EN variant renders.
- Platform: screenshots 390/1200 match `2i`/`3c` (3-col white cards with
  logo/serif name/description; mobile stacked cards with inline 88×40 logo +
  name; dashed CTA card with small Zalo button).
