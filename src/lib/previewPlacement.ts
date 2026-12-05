export type Box = { top: number; left: number; right: number; bottom: number; width: number };
export type Size = { width: number; height: number };
export type Point = { top: number; left: number };

const GAP = 12;
const EDGE = 8;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

/** Level with the anchor's top, nudged up only as far as needed to stay on screen. */
const sideTop = (anchor: Box, size: Size, viewport: Size) =>
  clamp(anchor.top, EDGE, Math.max(EDGE, viewport.height - size.height - EDGE));

const centeredLeft = (anchor: Box, size: Size, viewport: Size) =>
  clamp(anchor.left + anchor.width / 2 - size.width / 2, EDGE, viewport.width - size.width - EDGE);

/** Right of the anchor if it fits, else left, else below. Never above, so headings stay visible. */
export function placeBeside(anchor: Box, size: Size, viewport: Size): Point {
  if (anchor.right + GAP + size.width <= viewport.width - EDGE) {
    return { top: sideTop(anchor, size, viewport), left: anchor.right + GAP };
  }
  if (anchor.left - GAP - size.width >= EDGE) {
    return { top: sideTop(anchor, size, viewport), left: anchor.left - GAP - size.width };
  }
  return { top: anchor.bottom + GAP, left: centeredLeft(anchor, size, viewport) };
}

/** Over the anchor's right end, above it when there's room, otherwise below. */
export function placeAtEnd(anchor: Box, size: Size, viewport: Size): Point {
  const fitsAbove = anchor.top - size.height - GAP >= EDGE;
  return {
    top: fitsAbove ? anchor.top - size.height - GAP : anchor.bottom + GAP,
    left: clamp(anchor.right - size.width - 16, EDGE, viewport.width - size.width - EDGE),
  };
}

/** Shared photo height for a row of images (given as width/height ratios) that fits `maxWidth`. */
export function rowHeight(
  aspects: number[],
  maxWidth: number,
  { maxHeight, gap, padding }: { maxHeight: number; gap: number; padding: number },
) {
  const totalAspect = aspects.reduce((sum, aspect) => sum + aspect, 0);
  const fitHeight = (maxWidth - gap * (aspects.length - 1) - padding * 2) / totalAspect;
  return Math.min(maxHeight, fitHeight);
}

/** Bounding box of a w × h rectangle rotated by `degrees`. */
export function rotatedSize({ width, height }: Size, degrees: number): Size {
  const radians = (Math.abs(degrees) * Math.PI) / 180;
  return {
    width: width * Math.cos(radians) + height * Math.sin(radians),
    height: width * Math.sin(radians) + height * Math.cos(radians),
  };
}
