/** Converts geometry results into Excalidraw element skeletons (passed to convertToExcalidrawElements). */
import { GRID_PX, ticks, type Pt } from './geometry-tools';

export type Skel = Record<string, unknown> & { type: string; x: number; y: number };

export interface Style {
  strokeColor: string;
  strokeWidth: number;
}

export const DEFAULT_STYLE: Style = { strokeColor: '#1e1e1e', strokeWidth: 2 };
const base = (s: Style) => ({
  strokeColor: s.strokeColor,
  strokeWidth: s.strokeWidth,
  roughness: 0,
  roundness: null,
});

export function polyline(pts: Pt[], s: Style, closed = false): Skel {
  const p0 = pts[0]!;
  const all = closed ? [...pts, p0] : pts;
  return {
    type: 'line',
    x: p0.x,
    y: p0.y,
    points: all.map((p) => [p.x - p0.x, p.y - p0.y]),
    ...base(s),
  };
}

export function circle(c: Pt, r: number, s: Style): Skel {
  return {
    type: 'ellipse',
    x: c.x - r,
    y: c.y - r,
    width: 2 * r,
    height: 2 * r,
    backgroundColor: 'transparent',
    ...base(s),
  };
}

export function arrow(a: Pt, b: Pt, s: Style): Skel {
  return {
    type: 'arrow',
    x: a.x,
    y: a.y,
    points: [
      [0, 0],
      [b.x - a.x, b.y - a.y],
    ],
    endArrowhead: 'arrow',
    startArrowhead: null,
    ...base(s),
  };
}

export function label(p: Pt, text: string, s: Style, fontSize = 16): Skel {
  return { type: 'text', x: p.x, y: p.y, text, fontSize, strokeColor: s.strokeColor };
}

export function dot(p: Pt, s: Style, r = 3): Skel {
  return {
    type: 'ellipse',
    x: p.x - r,
    y: p.y - r,
    width: 2 * r,
    height: 2 * r,
    backgroundColor: s.strokeColor,
    fillStyle: 'solid',
    ...base(s),
    strokeWidth: 1,
  };
}

/** Coordinate axes with ticks every unit and number labels every `labelEvery` units. */
export function axes(
  origin: Pt,
  halfWidthPx: number,
  halfHeightPx: number,
  s: Style,
  unit = GRID_PX,
  labelEvery = 1,
): Skel[] {
  const out: Skel[] = [
    arrow(
      { x: origin.x - halfWidthPx, y: origin.y },
      { x: origin.x + halfWidthPx, y: origin.y },
      s,
    ),
    arrow(
      { x: origin.x, y: origin.y + halfHeightPx },
      { x: origin.x, y: origin.y - halfHeightPx },
      s,
    ),
    label({ x: origin.x + halfWidthPx - 4, y: origin.y + 6 }, 'x', s, 18),
    label({ x: origin.x + 8, y: origin.y - halfHeightPx - 4 }, 'y', s, 18),
    label({ x: origin.x - 14, y: origin.y + 4 }, '0', s, 12),
  ];
  const t = { ...s, strokeWidth: 1 };
  for (const v of ticks(-halfWidthPx / unit + 0.5, halfWidthPx / unit - 0.5)) {
    const x = origin.x + v * unit;
    out.push(
      polyline(
        [
          { x, y: origin.y - 4 },
          { x, y: origin.y + 4 },
        ],
        t,
      ),
    );
    if (v % labelEvery === 0) out.push(label({ x: x - 4, y: origin.y + 6 }, String(v), s, 12));
  }
  for (const v of ticks(-halfHeightPx / unit + 0.5, halfHeightPx / unit - 0.5)) {
    const y = origin.y - v * unit;
    out.push(
      polyline(
        [
          { x: origin.x - 4, y },
          { x: origin.x + 4, y },
        ],
        t,
      ),
    );
    if (v % labelEvery === 0) out.push(label({ x: origin.x + 6, y: y - 7 }, String(v), s, 12));
  }
  return out;
}
