import { describe, expect, it } from 'vitest';
import {
  angleAt,
  arcPoints,
  direction,
  dist,
  nextPointLabel,
  plotFunction,
  polygonAngles,
  polygonArea,
  regularPolygon,
  snap,
  snapAngle,
  sweep,
  ticks,
  toUnits,
} from '@/components/board/geometry-tools';

const close = (a: number, b: number, eps = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(eps);

describe('basic measures', () => {
  it('snaps and converts to grid units', () => {
    expect(snap({ x: 29, y: 11 }, true)).toEqual({ x: 20, y: 20 });
    expect(snap({ x: 29, y: 11 }, false)).toEqual({ x: 29, y: 11 });
    expect(toUnits(dist({ x: 0, y: 0 }, { x: 60, y: 80 }))).toBe(5);
  });
  it('uses math orientation (y up) for directions', () => {
    close(direction({ x: 0, y: 0 }, { x: 10, y: 0 }), 0);
    close(direction({ x: 0, y: 0 }, { x: 0, y: -10 }), 90);
    close(direction({ x: 0, y: 0 }, { x: -10, y: 0 }), 180);
  });
  it('measures angles like a protractor', () => {
    expect(angleAt({ x: 10, y: 0 }, { x: 0, y: 0 }, { x: 0, y: -10 })).toBe(90);
    expect(angleAt({ x: 10, y: 0 }, { x: 0, y: 0 }, { x: -10, y: -10 })).toBe(135);
    expect(angleAt({ x: 10, y: 0 }, { x: 0, y: 0 }, { x: 10, y: 10 })).toBe(45);
  });
  it('snaps directions to 15° steps', () => {
    const p = snapAngle({ x: 0, y: 0 }, { x: 100, y: 3 });
    close(p.y, 0);
    close(p.x, Math.hypot(100, 3));
  });
});

describe('compass', () => {
  it('produces arc points on the circle', () => {
    const pts = arcPoints({ x: 0, y: 0 }, 50, 0, 90);
    for (const p of pts) close(dist({ x: 0, y: 0 }, p), 50, 1e-9);
    close(pts[0]!.x, 50);
    close(pts.at(-1)!.y, -50); // 90° is up on screen
  });
  it('lets the sweep grow past 180° continuously', () => {
    let s = 0;
    for (const d of [90, 170, 200, 270, 350]) s = sweep(0, d, s);
    expect(s).toBe(350);
    expect(sweep(0, 350, 0)).toBe(-10);
  });
});

describe('polygons', () => {
  it('builds regular polygons with equal sides and correct angles', () => {
    const sq = regularPolygon({ x: 0, y: 0 }, { x: 10, y: 0 }, 4);
    expect(sq).toHaveLength(4);
    for (const a of polygonAngles(sq)) close(a, 90, 1e-6);
    close(polygonArea(sq), 200, 1e-6);
    const tri = regularPolygon({ x: 0, y: 0 }, { x: 0, y: -30 }, 3);
    for (const a of polygonAngles(tri)) close(a, 60, 1e-6);
  });
});

describe('function plots and axes', () => {
  it('plots a parabola through the origin', () => {
    const lines = plotFunction('y = x^2', { x: 100, y: 100 }, -2, 2, 20, 4);
    expect(lines).toHaveLength(1);
    expect(lines[0]![2]).toEqual({ x: 100, y: 100 });
    expect(lines[0]![0]).toEqual({ x: 60, y: 20 });
  });
  it('breaks at asymptotes and undefined points', () => {
    expect(plotFunction('1/x', { x: 0, y: 0 }, -2, 2, 20, 400).length).toBe(2);
    expect(plotFunction('sqrt(x)', { x: 0, y: 0 }, -2, 2, 20, 40).length).toBe(1);
  });
  it('creates ticks without zero', () => {
    expect(ticks(-2.5, 2.5)).toEqual([-2, -1, 1, 2]);
  });
  it('labels points A, B, … skipping used names', () => {
    expect(nextPointLabel(new Set(['A', 'B']))).toBe('C');
  });
});
