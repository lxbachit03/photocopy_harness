/**
 * Pure state helpers for the image lightbox (mockups 3d/3e), kept out of the
 * component so navigation and zoom rules are unit-testable.
 */

export type ZoomLevel = 1 | 2;

/** Arrow/key navigation wraps around the gallery. */
export function nextIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current + 1) % total;
}

export function prevIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return (current - 1 + total) % total;
}

export function clampIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(Math.max(index, 0), total - 1);
}

/** Double-tap/double-click and the desktop control toggle 100% ↔ 200%. */
export function toggleZoom(zoom: ZoomLevel): ZoomLevel {
  return zoom === 1 ? 2 : 1;
}

export function zoomLabel(zoom: ZoomLevel): string {
  return `Zoom ${zoom * 100}%`;
}

const swipeCloseThreshold = 80;
const swipeNavigateThreshold = 48;

/**
 * Gesture from a touch delta: swipe down closes (only at 100%, so panning a
 * zoomed image never dismisses), horizontal swipes navigate.
 */
export function swipeAction(
  deltaX: number,
  deltaY: number,
  zoom: ZoomLevel,
): "close" | "next" | "prev" | "none" {
  if (zoom !== 1) return "none";
  if (deltaY > swipeCloseThreshold && Math.abs(deltaX) < deltaY) return "close";
  if (Math.abs(deltaX) > swipeNavigateThreshold && Math.abs(deltaY) < Math.abs(deltaX)) {
    return deltaX < 0 ? "next" : "prev";
  }
  return "none";
}
