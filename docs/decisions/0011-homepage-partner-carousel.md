# 0011 Homepage Partner Logo Carousel Diverges From Design Handoff

Date: 2026-07-08

## Status

Accepted

## Context

The design handoff (`design_handoff_hoang_dung_website/`) is the pixel-perfect
UI contract, and its homepage mockups `2d`/`2e` contain no customers/partners
section. During US-004 intake (#4) the human requested one anyway: a
"carousel logos" section — an auto-scrolling slider of partner logos — with
10 mocked partners as samples. The handoff is a customer-provided artifact we
do not edit, so the shipped homepage now intentionally diverges from it, and
a future mockup-vs-site reconciliation could misread the carousel as
unauthorized drift and remove it.

## Decision

The homepage includes a "Khách hàng đã tin tưởng" partner logo carousel as a
deliberate, human-approved addition to mockup `2d`/`2e`. The section is a
pure-CSS marquee over the `partners` data model (sorted by `sort_order`),
pauses on hover and under `prefers-reduced-motion`, and keeps partner names
in the SSR HTML. Ten sample partners with generated SVG wordmark logos stand
in until the owner provides the real client list. For this section, product
docs (`docs/product/partners-and-about.md`) — not the handoff — are the
source of truth.

## Alternatives Considered

1. Record the change only in the story/intake notes. Rejected: story files
   describe one slice; divergence from the standing UI contract needs a
   durable record that reconciliation work will check.
2. Treat it as harness backlog/friction. Rejected: nothing about the harness
   or process failed; this is a product-behavior decision, not a
   collaboration improvement.

## Consequences

Positive:

- Future agents comparing the site against the handoff know the carousel is
  intentional and keep it.
- The pattern is set for later approved deviations: story + product doc +
  decision record.

Tradeoffs:

- The handoff is no longer the complete homepage spec; readers must also
  check `partners-and-about.md` for this section.

## Follow-Up

- Owner supplies the real partner list and logos (US-004 human checklist);
  sample SVGs in `src/frontend/public/partners/` are then deleted.
- The E05 partners page reuses the same `partners` data layer.
