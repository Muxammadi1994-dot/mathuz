/** Pure helpers for the whiteboard (unit-tested). */
export const GRID = 20;

/** Length of a polyline element in grid units (Excalidraw line/arrow points are relative to x,y). */
export function polylineLength(
  points: readonly (readonly [number, number])[],
  grid = GRID,
): number {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]!;
    const [x1, y1] = points[i]!;
    len += Math.hypot(x1 - x0, y1 - y0);
  }
  return Math.round((len / grid) * 10) / 10;
}

/** Bounding box of elements (for placing AI annotations next to the work). */
export function bounds(
  els: { x: number; y: number; width: number; height: number; isDeleted?: boolean }[],
) {
  const live = els.filter((e) => !e.isDeleted);
  if (live.length === 0) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
  return {
    minX: Math.min(...live.map((e) => e.x)),
    minY: Math.min(...live.map((e) => e.y)),
    maxX: Math.max(...live.map((e) => e.x + e.width)),
    maxY: Math.max(...live.map((e) => e.y + e.height)),
  };
}

/** Wraps text to a max number of characters per line (for sticky-note annotations). */
export function wrap(text: string, width = 42): string {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > width) {
      if (cur) lines.push(cur);
      cur = w;
    } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.join('\n');
}
