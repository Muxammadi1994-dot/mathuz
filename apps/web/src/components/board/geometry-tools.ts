/**
 * Pure geometry for whiteboard instruments (compass, ruler, protractor, polygons, axes, function plots).
 * Coordinates are scene pixels; one grid cell (GRID px) = 1 unit. Unit-tested.
 */
import { compile } from 'mathjs';

export type Pt = { x: number; y: number };
export const GRID_PX = 20;

export const dist = (a: Pt, b: Pt) => Math.hypot(b.x - a.x, b.y - a.y);
export const toUnits = (px: number, grid = GRID_PX) => Math.round((px / grid) * 100) / 100;
const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Snaps to grid intersections when `enabled`. */
export function snap(p: Pt, enabled: boolean, grid = GRID_PX): Pt {
  return enabled ? { x: Math.round(p.x / grid) * grid, y: Math.round(p.y / grid) * grid } : p;
}

/** Snaps the direction from `a` to `b` to multiples of `stepDeg` keeping the length. */
export function snapAngle(a: Pt, b: Pt, stepDeg = 15): Pt {
  const r = dist(a, b);
  const ang = Math.round(deg(Math.atan2(b.y - a.y, b.x - a.x)) / stepDeg) * stepDeg;
  return { x: a.x + r * Math.cos(rad(ang)), y: a.y + r * Math.sin(rad(ang)) };
}

/** Mathematical direction of a vector in degrees (0..360, counter-clockwise, y axis pointing up on screen). */
export function direction(from: Pt, to: Pt): number {
  const d = deg(Math.atan2(-(to.y - from.y), to.x - from.x));
  return (d + 360) % 360;
}

/** Angle ∠AVB in degrees (0..180). */
export function angleAt(a: Pt, v: Pt, b: Pt): number {
  let d = Math.abs(direction(v, a) - direction(v, b));
  if (d > 180) d = 360 - d;
  return Math.round(d * 10) / 10;
}

/** Signed sweep (degrees) from start direction to current direction, continuing past ±180 using the previous sweep. */
export function sweep(startDir: number, currentDir: number, previous = 0): number {
  let s = currentDir - startDir;
  // choose the representation closest to the previous sweep (so the arc can grow beyond 180°)
  while (s - previous > 180) s -= 360;
  while (s - previous < -180) s += 360;
  return Math.max(-360, Math.min(360, s));
}

/** Points of a circular arc (screen coordinates) from `startDir` sweeping `sweepDeg` (math angles, CCW positive). */
export function arcPoints(c: Pt, r: number, startDir: number, sweepDeg: number, step = 4): Pt[] {
  const n = Math.max(2, Math.ceil(Math.abs(sweepDeg) / step));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = rad(startDir + (sweepDeg * i) / n);
    return { x: c.x + r * Math.cos(a), y: c.y - r * Math.sin(a) };
  });
}

/** Regular n-gon with the given center and one vertex. */
export function regularPolygon(c: Pt, vertex: Pt, n: number): Pt[] {
  const r = dist(c, vertex);
  const a0 = Math.atan2(vertex.y - c.y, vertex.x - c.x);
  return Array.from({ length: n }, (_, i) => {
    const a = a0 + (2 * Math.PI * i) / n;
    return { x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) };
  });
}

/** Polygon interior angles (degrees) — used to label triangles. */
export function polygonAngles(pts: Pt[]): number[] {
  return pts.map((p, i) =>
    angleAt(pts[(i - 1 + pts.length) % pts.length]!, p, pts[(i + 1) % pts.length]!),
  );
}

export function polygonPerimeter(pts: Pt[]): number {
  return pts.reduce((s, p, i) => s + dist(p, pts[(i + 1) % pts.length]!), 0);
}

/** Shoelace area (px²). */
export function polygonArea(pts: Pt[]): number {
  return (
    Math.abs(
      pts.reduce(
        (s, p, i) => s + p.x * pts[(i + 1) % pts.length]!.y - pts[(i + 1) % pts.length]!.x * p.y,
        0,
      ),
    ) / 2
  );
}

/**
 * Samples y = f(x) around an origin (screen px) with `unit` px per 1. Returns polylines; breaks at undefined values
 * and vertical jumps (asymptotes such as 1/x or tan x).
 */
export function plotFunction(
  expr: string,
  origin: Pt,
  xMin: number,
  xMax: number,
  unit = GRID_PX,
  samples = 400,
): Pt[][] {
  const f = compile(expr.replace(/^\s*y\s*=\s*/i, '').replace(/\*\*/g, '^'));
  const lines: Pt[][] = [];
  let cur: Pt[] = [];
  let prevY: number | null = null;
  const yLimit = 1e4;
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    let y: number;
    try {
      const v = f.evaluate({ x, pi: Math.PI, e: Math.E }) as unknown;
      y = typeof v === 'number' ? v : NaN;
    } catch {
      y = NaN;
    }
    const jump = prevY !== null && Number.isFinite(y) && Math.abs(y - prevY) > (xMax - xMin) * 2;
    if (!Number.isFinite(y) || Math.abs(y) > yLimit || jump) {
      if (cur.length > 1) lines.push(cur);
      cur = [];
      prevY = Number.isFinite(y) ? y : null;
      if (!Number.isFinite(y) || Math.abs(y) > yLimit) continue;
    }
    cur.push({ x: origin.x + x * unit, y: origin.y - y * unit });
    prevY = y;
  }
  if (cur.length > 1) lines.push(cur);
  return lines;
}

/** Tick positions (in units) for an axis segment. */
export function ticks(minUnits: number, maxUnits: number, every = 1): number[] {
  const out: number[] = [];
  for (let v = Math.ceil(minUnits / every) * every; v <= maxUnits; v += every)
    if (v !== 0) out.push(Math.round(v * 1000) / 1000);
  return out;
}

/** Next label for a new point: A, B, …, Z, A₁, B₁ … */
export function nextPointLabel(used: Set<string>): string {
  for (let k = 0; k < 10; k++) {
    for (let i = 0; i < 26; i++) {
      const l =
        String.fromCharCode(65 + i) +
        (k === 0 ? '' : String(k).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)]!));
      if (!used.has(l)) return l;
    }
  }
  return '?';
}
