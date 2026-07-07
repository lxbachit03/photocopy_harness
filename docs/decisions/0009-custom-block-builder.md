# 0009 Custom Locked Block Builder Instead of Puck and Tiptap

Date: 2026-07-07

## Status

Accepted

## Context

`SPEC.md` proposed Puck for product descriptions and Tiptap for blog posts.
The later design handoff (`design_handoff_hoang_dung_website/README.md`, the
finalized UI) instead specifies a self-built page builder with exactly 6
style-locked blocks and suggests blog bodies use the same block model. The two
sources conflicted; the human resolved it at intake on 2026-07-07.

## Decision

- Build a custom block editor with exactly 6 block types: heading, paragraph,
  image, imageText, quote, compare. Styling is locked to the design tokens;
  admins cannot choose colors or fonts.
- Content is stored as JSON `[{ type, data }, ...]` per language and rendered
  server-side on public pages.
- Blog posts use the same block builder and renderer. Puck and Tiptap are
  both dropped.

## Alternatives Considered

1. Puck as specced. Rejected: free-form layout fights the locked design
   system, adds a heavy dependency, and the handoff is the newer, confirmed
   contract.
2. Tiptap for blog only. Rejected: two editors and two render pipelines for
   content the 6 blocks already cover.

## Consequences

Positive:

- One editor, one JSON shape, one SSR renderer for products and blog.
- Admins cannot break the visual identity; pixel-perfect rendering is
  feasible.
- Fewer dependencies (only a drag-and-drop lib such as dnd-kit).

Tradeoffs:

- Inline rich-text (bold/italic/lists inside a paragraph) is not available
  unless a block is extended later.
- New content needs beyond the 6 blocks require code changes.

## Follow-Up

- `docs/product/page-builder.md` is the living contract for block shapes.
- Revisit if editors request inline formatting or new block types.
