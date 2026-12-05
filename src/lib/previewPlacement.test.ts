import { describe, expect, it } from "vitest";
import { placeBeside, rotatedSize, rowHeight } from "./previewPlacement";

const viewport = { width: 1280, height: 800 };
const size = { width: 440, height: 220 };
const box = (left: number, top: number, width = 200, height = 230) => ({
  left,
  top,
  width,
  right: left + width,
  bottom: top + height,
});

describe("placeBeside", () => {
  it("goes to the right of the anchor when there's room", () => {
    const anchor = box(290, 350);
    expect(placeBeside(anchor, size, viewport)).toEqual({ top: 350, left: anchor.right + 12 });
  });

  it("falls back to the left when the right side is too narrow", () => {
    const anchor = box(960, 350);
    expect(placeBeside(anchor, size, viewport)).toEqual({ top: 350, left: 960 - 12 - 440 });
  });

  it("falls back to below when neither side fits", () => {
    const anchor = box(20, 100, 350);
    const { top, left } = placeBeside(anchor, size, { width: 390, height: 800 });

    expect(top).toBe(anchor.bottom + 12);
    expect(left).toBeGreaterThanOrEqual(8);
  });

  it("never starts above the anchor while the anchor's top is on screen", () => {
    for (const anchor of [box(290, 120), box(960, 300), box(20, 100, 350)]) {
      for (const view of [viewport, { width: 390, height: 800 }]) {
        expect(placeBeside(anchor, size, view).top).toBeGreaterThanOrEqual(anchor.top);
      }
    }
  });
});

describe("rowHeight", () => {
  it("uses the full height when the row fits", () => {
    expect(rowHeight([0.75, 4 / 3], 1000, { maxHeight: 200, gap: 8, padding: 8 })).toBe(200);
  });

  it("shrinks every photo by the same amount to fit a narrow screen", () => {
    const height = rowHeight([0.75, 4 / 3], 340, { maxHeight: 200, gap: 8, padding: 8 });
    expect(height * (0.75 + 4 / 3) + 8 + 16).toBeCloseTo(340);
  });
});

describe("rotatedSize", () => {
  it("grows the box slightly for a small tilt", () => {
    const tilted = rotatedSize({ width: 400, height: 200 }, -2);
    expect(tilted.width).toBeGreaterThan(400);
    expect(tilted.height).toBeGreaterThan(200);
  });
});
