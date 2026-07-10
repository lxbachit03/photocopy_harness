import { describe, expect, it } from "vitest";
import {
  clampIndex,
  nextIndex,
  prevIndex,
  swipeAction,
  toggleZoom,
  zoomLabel,
} from "./lightbox";

describe("lightbox navigation", () => {
  it("wraps forward and backward", () => {
    expect(nextIndex(0, 5)).toBe(1);
    expect(nextIndex(4, 5)).toBe(0);
    expect(prevIndex(0, 5)).toBe(4);
    expect(prevIndex(3, 5)).toBe(2);
  });

  it("clamps an opening index into range", () => {
    expect(clampIndex(-1, 5)).toBe(0);
    expect(clampIndex(9, 5)).toBe(4);
    expect(clampIndex(2, 5)).toBe(2);
  });

  it("handles empty galleries without dividing by zero", () => {
    expect(nextIndex(0, 0)).toBe(0);
    expect(prevIndex(0, 0)).toBe(0);
    expect(clampIndex(3, 0)).toBe(0);
  });
});

describe("zoom", () => {
  it("toggles between 100% and 200%", () => {
    expect(toggleZoom(1)).toBe(2);
    expect(toggleZoom(2)).toBe(1);
  });

  it("labels the current zoom per mockup 3e", () => {
    expect(zoomLabel(1)).toBe("Zoom 100%");
    expect(zoomLabel(2)).toBe("Zoom 200%");
  });
});

describe("swipeAction", () => {
  it("closes on a mostly-vertical swipe down", () => {
    expect(swipeAction(10, 120, 1)).toBe("close");
  });

  it("navigates on horizontal swipes", () => {
    expect(swipeAction(-90, 8, 1)).toBe("next");
    expect(swipeAction(90, 8, 1)).toBe("prev");
  });

  it("ignores small movements and swipe-up", () => {
    expect(swipeAction(4, 6, 1)).toBe("none");
    expect(swipeAction(0, -120, 1)).toBe("none");
  });

  it("does nothing while zoomed so panning cannot dismiss", () => {
    expect(swipeAction(10, 120, 2)).toBe("none");
    expect(swipeAction(-90, 8, 2)).toBe("none");
  });
});
