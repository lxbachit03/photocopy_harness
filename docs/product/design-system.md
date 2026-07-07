# Design System

The UI contract is the high-fidelity HTML mockup in
`design_handoff_hoang_dung_website/`:

- `README.md` there is the authoritative spec: tokens, components, per-screen
  layout, interactions. Read it before any UI work.
- `Thiết kế UI - Hoàng Dung.dc.html` is the pixel-perfect reference (open in
  a browser; screens are anchored `1b`–`3e`). Colors, type, spacing, radii,
  and copy are final. Striped images are placeholders → `next/image` with
  admin-uploaded photos.

This doc records only the durable highlights; the handoff README stays the
source of truth for details.

## Tokens (tailwind theme.extend)

- Colors: `ink #1C1B1A`, `body #4A4741`, `muted #6E6A63`, `faint #9B968D`,
  `navy #24406B` (+ tint `#EDF1F7`, the only brand accent), `zalo #0068FF`
  (Zalo CTA only), `paper #FBFAF7` (public bg), `admin #F4F3F0` (admin bg),
  `line #E7E4DE` (card borders; inputs `#D8D4CC`), plus
  success/warning/danger.
- Fonts via `next/font` (Google): Be Vietnam Pro 400/500/600/700 (UI + body),
  Lora 500/600 + italic (public headings only). **Admin never uses serif.**
- Radii: images 2px, cards/inputs 8–12px, chips/pills/CTAs 999px.
- White cards with 1px `line` border, no shadows — except the Zalo CTA
  (`0 8px 20px rgba(0,104,255,.22)`).
- 4px spacing scale; all hit targets ≥ 44px.
- Breakpoints per mockup: mobile 390px, desktop 1200px container (36px side
  padding desktop, 16–20px mobile).

## Shared Components

Header (66/56px), Zalo CTA pill (max one prominent per screen), secondary
pill button, admin primary button (navy, radius 8), ProductCard, footer (ink
background, 3 columns), status badges (admin), skeleton cards, empty states,
lightbox (`3d`/`3e`: dark overlay, pinch-zoom + double-tap on mobile, arrows +
keyboard on desktop, thumbnail strip).

## Interaction Rules

- Hover: links → zalo blue; product card image scales 1.02 in 200ms — subtle
  only.
- Admin: confirm before delete; toast on successful save.
- Icons: lucide-react (thin stroke); official Zalo logo for the CTA.
