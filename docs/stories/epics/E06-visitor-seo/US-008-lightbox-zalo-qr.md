# US-008 Product Image Lightbox and Desktop Zalo QR

Intake: #6. Epic: E06 (SPEC Phase 5, US-5.1 remainder + US-5.3 desktop AC).
Mockups: `3d` (lightbox mobile), `3e` (lightbox desktop).

## Status

implemented

## Lane

normal

## Product Contract

On the product detail page, clicking/tapping any gallery image opens a
full-screen lightbox: overlay `#131211`; header with product name, "n / N"
counter, and a 44px round close button (`rgba(255,255,255,.12)`); the image
centered. Mobile: pinch-zoom, double-tap toggles 2×, swipe down closes.
Desktop: 48px prev/next arrows, a "Zoom 100%" control, and `←`/`→`/`Esc`
keys. Bottom thumbnail strip: active thumb has a white outline, others are
at opacity .5. While the lightbox is open, the mobile sticky Zalo CTA is
hidden. Separately, the desktop detail CTA gains a Zalo QR code (encodes the
same `https://zalo.me/<phone>` link, generated locally — no API, nothing
stored).

## Relevant Product Docs

- `docs/product/catalog.md` (gallery → lightbox)
- `docs/product/overview.md` (Contact Behavior: QR, sticky CTA hidden rule)
- `docs/product/design-system.md`

## Acceptance Criteria

- Click/tap on gallery main image or thumbnail opens the lightbox at that
  image, matching `3d`/`3e` (overlay color, header, close button, thumbnail
  strip states).
- Desktop: arrows and `←`/`→` navigate, `Esc` closes, "Zoom 100%" control
  present; images ordered by `sort_order`.
- Mobile: swipe navigates, swipe-down (or close button) closes; sticky Zalo
  CTA is hidden while open.
- Lightbox images go through `next/image` with the product's alt text.
- Desktop detail page shows a scannable Zalo QR near the CTA pill that
  encodes `https://zalo.me/<phone>`.
- Open/close transitions have a reduced-motion fallback (no frozen or
  invisible states under `prefers-reduced-motion`).

## Design Notes

- Commands: none.
- Queries: existing product images by `sort_order` (no data changes).
- API: none (QR generated at build/render time from the Zalo URL).
- Tables: none.
- Domain rules: at most one prominent Zalo CTA per screen still holds.
- UI surfaces: `/[locale]/san-pham/[slug]` (gallery, detail CTA). The
  deferred-lightbox note in `src/frontend/src/components/product-gallery.tsx`
  is resolved by this story.

## Validation

| Layer | Expected proof |
| --- | --- |
| Unit | Lightbox state helpers (index navigation, wrap/clamp, zoom toggle) |
| Integration | `npm run build` passes; detail page still SSG |
| E2E | Browser: click image → lightbox opens with counter/thumbs; arrows + Esc work; sticky CTA hidden while open; QR element present on desktop |
| Platform | Screenshots 390px/1200px against `3d`/`3e`; reduced-motion mode checked |
| Release | Deferred |

## Harness Delta

None.

## Evidence

2026-07-10:

- Unit: `npm test` 51/51 pass (9 new in `src/lib/lightbox.test.ts`:
  wrap/clamp navigation, zoom toggle + label, swipe gesture rules incl.
  no-dismiss-while-zoomed).
- Integration: `npm run lint` + `npm run build` pass; `qrcode` dependency
  added for build-time SVG generation (no client JS, no API).
- E2E (Playwright, prod server): desktop 1200 — click main image opens the
  dialog with name + "· n / 5" counter, ArrowRight advances to 2/5, Zoom
  control toggles 100%↔200% (`scale(2)` applied), Esc closes and removes
  the body flag; "+N" cell opens at image 5. Mobile 390 — tap opens; the
  sticky Zalo CTA computes `display:none` while open; zoom pill and arrows
  hidden per mockup 3d; body scroll locked. QR card renders beside the
  scan caption on desktop.
- Platform: screenshots 390/1200 match `3d`/`3e` (overlay `#131211`, header
  layout, 44px close, 48px arrows, thumbnail strip with active white
  outline and 50% siblings). Reduced motion: the lightbox has no entrance
  animation and uses `motion-safe:` transitions only, so open/close/zoom
  are static-safe by construction.
- Touch gestures (pinch beyond double-tap 2×) are unit-covered via
  `swipeAction`; real-device pinch-zoom left to manual QA at launch.
