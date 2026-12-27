/** Helpers of the extended SAT bank (bank-*.ts): figures and tables as data, options as short texts. */
import type { Figure, FigureItem, Pt } from '../figure';
import type { Rng } from '../gen/rng';
import type { Draft, SkillDef } from '../gen/types';
import type { Localized } from '../schema';
import { opt, TL } from '../programs/bank-kit';

export * from '../programs/bank-kit';
export { cv, pN, poly, sN } from '../gen/text';
export type { Draft, Rng, Pt, FigureItem };

export type Extra = NonNullable<SkillDef['extra']>;
/** Attaches the additional kinds of a bank file to the skills of a domain. */
export const withExtra = (skills: SkillDef[], extra: Record<string, Extra>): SkillDef[] =>
  skills.map((s) => (extra[s.id] ? { ...s, extra: extra[s.id] } : s));

/** Localized options (first one correct). */
export const O = (...rows: [string, string, string][]) => rows.map((r) => opt(...r));

/** Adds a drawing to a draft. */
export const withFig = (d: Draft, alt: Localized, items: FigureItem[], w?: number): Draft => ({
  ...d,
  figure: { alt, items, ...(w ? { w } : {}) } satisfies Figure,
});

export const seg = (a: Pt, b: Pt, o: { dash?: boolean; bold?: boolean } = {}): FigureItem => ({
  t: 'seg',
  a,
  b,
  ...o,
});
export const txt = (
  at: Pt,
  s: string | Localized,
  pos?: 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw',
): FigureItem => ({ t: 'text', at, s, ...(pos ? { pos } : {}) });
export const dot = (at: Pt): FigureItem => ({ t: 'dot', at });

const r3 = (v: number) => Math.round(v * 1000) / 1000;

/** Points of y = f(x) that stay inside the window (for graphs on a grid). */
export function plot(f: (x: number) => number, [x0, x1]: Pt, [y0, y1]: Pt, n = 160): FigureItem {
  const p: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const y = f(x);
    if (Number.isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9) p.push([r3(x), r3(y)]);
  }
  return { t: 'curve', p };
}

/** A straight line clipped to a window. */
export function lineIn(m: number, b: number, [x0, x1]: Pt, [y0, y1]: Pt, dash = false): FigureItem {
  const c: Pt[] = [];
  const add = (x: number, y: number) => {
    if (x < x0 - 1e-9 || x > x1 + 1e-9 || y < y0 - 1e-9 || y > y1 + 1e-9) return;
    if (!c.some((q) => Math.abs(q[0] - x) + Math.abs(q[1] - y) < 1e-6)) c.push([r3(x), r3(y)]);
  };
  add(x0, m * x0 + b);
  add(x1, m * x1 + b);
  if (m) {
    add((y0 - b) / m, y0);
    add((y1 - b) / m, y1);
  }
  return seg(c[0]!, c[1]!, { bold: true, ...(dash ? { dash } : {}) });
}

/** Two-row (x / y) table in LaTeX. */
export const xy = (xs: (number | string)[], ys: (number | string)[], x = 'x', y = 'f(x)') =>
  `$\\begin{array}{c|${'c'.repeat(xs.length)}} ${x} & ${xs.join(' & ')} \\\\ \\hline ${y} & ${ys.join(' & ')} \\end{array}$`;

/**
 * Chart frame drawn by hand: x and y may have very different scales, so the data are mapped to a 10 × 7 box
 * and the axis numbers are written as texts.
 */
export function chart(o: {
  x: [from: number, to: number, step: number];
  y: [from: number, to: number, step: number];
  xl: Localized;
  yl: Localized;
}): { at: (x: number, y: number) => Pt; frame: FigureItem[] } {
  const W = 10;
  const H = 7;
  const at = (x: number, y: number): Pt => [
    r3(((x - o.x[0]) / (o.x[1] - o.x[0])) * W),
    r3(((y - o.y[0]) / (o.y[1] - o.y[0])) * H),
  ];
  const frame: FigureItem[] = [seg([0, 0], [W, 0]), seg([0, 0], [0, H])];
  const num = (v: number) =>
    TL((l) => (l === 'en' ? String(r3(v)) : String(r3(v)).replace('.', ',')));
  for (let v = o.x[0]; v <= o.x[1] + 1e-9; v += o.x[2]) {
    const px = at(v, o.y[0])[0];
    frame.push(seg([px, 0], [px, 0.15]), txt([px, 0], num(v), 's'));
  }
  for (let v = o.y[0]; v <= o.y[1] + 1e-9; v += o.y[2]) {
    const py = at(o.x[0], v)[1];
    if (v > o.y[0]) frame.push(seg([0, py], [W, py], { dash: true }));
    frame.push(txt([0, py], num(v), 'w'));
  }
  frame.push(txt([W / 2, -1.2], o.xl), txt([0, H + 0.3], o.yl, 'n'));
  return { at, frame };
}

export const M = (s: string | number) => `$${s}$`;
