# Page Builder

Custom block-based editor for free-form content. Replaces Puck from the
original spec (decision 0009). Used for product descriptions
(`products.content_blocks_vi/_en`) and blog post bodies (`posts.content_*`).

## Principles

- Exactly 6 block types with locked styling. Admins arrange content; they
  never choose colors, fonts, or spacing. Rendering always uses the design
  tokens (`design-system.md`).
- Content is stored as a JSON array `[{ type, data }, ...]` per language.
- Public pages render blocks **server-side** — builder output must never
  require client JS to display (SEO requirement).

## Block Types

| Type | Data | Public rendering |
| --- | --- | --- |
| `heading` | `{ text }` | Serif H2 |
| `paragraph` | `{ text }` | Body text, line-height ≥ 1.7 |
| `image` | `{ src, alt }` | Full-width `next/image`, radius 2px |
| `imageText` | `{ src, alt, text, imageSide: 'left' \| 'right' }` | 2 columns, side swappable |
| `quote` | `{ text, source? }` | Serif italic, centered; source uppercase |
| `compare` | `{ leftTitle, leftText, rightTitle, rightText }` | 2 white cards with uppercase navy titles |

Rendering reference: mockup `2a` content column (max-width 720px, centered).

## Editor Behavior (admin, mockup `2k`)

- Blocks stack vertically; each is a bordered card (radius 8px) with a drag
  handle `⠿`, an uppercase type tag on navy-tint, a content preview, and a
  remove button. Selected block: 2px navy border.
- Drag-and-drop reordering (dnd-kit or equivalent).
- "+ Thêm block" adds one of the 6 types.
- Separate VI and EN content for the same product/post, switched by the
  segmented "Tiếng Việt | English" toggle.

## Default Layout Templates

- Each `product_type` carries a `default_layout_template` (same JSON shape).
- When creating a new product, the editor pre-loads the selected type's
  template as the starting layout; the admin can then edit freely.

## Validation Expectations

- Unit: JSON → component mapping renders every block type; unknown block
  types fail safely (skipped, logged) rather than crashing the page.
- E2E: create blocks in admin, publish, verify the public page HTML source
  contains the rendered content (SSR proof).
