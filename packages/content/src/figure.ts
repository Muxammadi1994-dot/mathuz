import { z } from 'zod';

/**
 * Figures as data: a question stores the points and segments, the web app draws them as an SVG that follows
 * the theme (light/dark) and the screen width. Coordinates are mathematical (y up), in any unit; the drawing is
 * fitted to its content. Labels are plain text (Unicode, no LaTeX): 'A', 'x', '30°', '2√3'.
 */
const pt = z.tuple([z.number(), z.number()]);
export type Pt = z.infer<typeof pt>;
const label = z.union([z.string(), z.object({ uz: z.string(), ru: z.string(), en: z.string() })]);

const item = z.discriminatedUnion('t', [
  /** segment; arrow draws a head at b */
  z.object({
    t: z.literal('seg'),
    a: pt,
    b: pt,
    dash: z.boolean().optional(),
    bold: z.boolean().optional(),
    arrow: z.boolean().optional(),
  }),
  /** closed polygon; shade fills it lightly */
  z.object({
    t: z.literal('poly'),
    p: z.array(pt).min(3),
    shade: z.boolean().optional(),
    dash: z.boolean().optional(),
  }),
  z.object({
    t: z.literal('circle'),
    c: pt,
    r: z.number().positive(),
    shade: z.boolean().optional(),
    dash: z.boolean().optional(),
  }),
  /** ellipse arc in degrees (from, to), counter-clockwise; without them the whole ellipse. rx = ry: circle arc */
  z.object({
    t: z.literal('arc'),
    c: pt,
    rx: z.number().positive(),
    ry: z.number().positive(),
    from: z.number().optional(),
    to: z.number().optional(),
    dash: z.boolean().optional(),
    bold: z.boolean().optional(),
  }),
  /** curve through points (graphs of functions); shade fills the closed region */
  z.object({
    t: z.literal('curve'),
    p: z.array(pt).min(2),
    dash: z.boolean().optional(),
    shade: z.boolean().optional(),
  }),
  z.object({ t: z.literal('dot'), at: pt, open: z.boolean().optional() }),
  /** text; pos = the side of the point it stands on (n, s, e, w, ne, nw, se, sw), default: centred on it */
  z.object({
    t: z.literal('text'),
    at: pt,
    s: label,
    pos: z.enum(['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']).optional(),
  }),
  /** angle a–v–b (the smaller one): n arcs and an optional label */
  z.object({
    t: z.literal('angle'),
    v: pt,
    a: pt,
    b: pt,
    n: z.number().int().min(1).max(3).optional(),
    s: z.string().optional(),
  }),
  /** right-angle mark at v */
  z.object({ t: z.literal('right'), v: pt, a: pt, b: pt }),
  /** equal-segment ticks in the middle of ab */
  z.object({ t: z.literal('tick'), a: pt, b: pt, n: z.number().int().min(1).max(3).optional() }),
  /** coordinate axes; grid: step of the grid lines, num: step of the numbers */
  z.object({
    t: z.literal('axes'),
    x: pt,
    y: pt,
    grid: z.number().positive().optional(),
    num: z.number().positive().optional(),
    xl: z.string().optional(),
    yl: z.string().optional(),
  }),
]);
export type FigureItem = z.infer<typeof item>;

export const figureSchema = z.object({
  /** what the picture shows, for screen readers and the AI tutor */
  alt: z.object({ uz: z.string().min(1), ru: z.string().min(1), en: z.string().min(1) }),
  items: z.array(item).min(1),
  /** width on screen in px (default 280) */
  w: z.number().min(120).max(560).optional(),
});
export type Figure = z.infer<typeof figureSchema>;

/** Every point that must fit into the drawing. */
export function figureBounds(f: Figure): { x0: number; y0: number; x1: number; y1: number } {
  const xs: number[] = [];
  const ys: number[] = [];
  const add = ([x, y]: Pt) => {
    xs.push(x);
    ys.push(y);
  };
  for (const i of f.items)
    switch (i.t) {
      case 'seg':
      case 'tick':
        add(i.a);
        add(i.b);
        break;
      case 'poly':
      case 'curve':
        i.p.forEach(add);
        break;
      case 'circle':
        add([i.c[0] - i.r, i.c[1] - i.r]);
        add([i.c[0] + i.r, i.c[1] + i.r]);
        break;
      case 'arc': {
        const a = i.from ?? 0;
        const b = i.to ?? 360;
        for (let k = 0; k <= 24; k++) {
          const w = ((a + ((b - a) * k) / 24) * Math.PI) / 180;
          add([i.c[0] + i.rx * Math.cos(w), i.c[1] + i.ry * Math.sin(w)]);
        }
        break;
      }
      case 'dot':
      case 'text':
        add(i.at);
        break;
      case 'angle':
      case 'right':
        add(i.v);
        break;
      case 'axes':
        add([i.x[0], i.y[0]]);
        add([i.x[1], i.y[1]]);
        break;
    }
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}
