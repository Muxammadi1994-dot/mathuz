import {
  figureBounds,
  type Figure as FigureData,
  type FigureItem,
  type Pt,
} from '@mathuz/content/figure';
import { cn } from '@/lib/utils';

const FONT = 14;
const PAD = 24;

type Loc = 'uz' | 'ru' | 'en';

/** Draws a question's figure (packages/content/src/figure.ts) in the text colour of the theme. */
export function Figure({
  figure,
  locale,
  className,
}: {
  figure: FigureData;
  locale: string;
  className?: string;
}) {
  const l: Loc = locale === 'ru' || locale === 'en' ? locale : 'uz';
  const b = figureBounds(figure);
  const w = figure.w ?? 280;
  const dx = b.x1 - b.x0 || 1;
  const dy = b.y1 - b.y0 || 1;
  // one scale for both axes (a circle stays a circle); tall figures are limited by the height
  const k = Math.min((w - 2 * PAD) / dx, 300 / dy);
  const W = dx * k + 2 * PAD;
  const H = dy * k + 2 * PAD;
  const X = (x: number) => Math.round((PAD + (x - b.x0) * k) * 100) / 100;
  const Y = (y: number) => Math.round((PAD + (b.y1 - y) * k) * 100) / 100;
  const P = (p: Pt) => `${X(p[0])},${Y(p[1])}`;
  const items = [...figure.items].sort((p, q) => layer(p) - layer(q));
  return (
    <svg
      viewBox={`0 0 ${Math.round(W)} ${Math.round(H)}`}
      width={Math.round(W)}
      role="img"
      aria-label={figure.alt[l]}
      className={cn('my-2 block h-auto max-w-full select-none text-foreground', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-testid="figure"
    >
      {items.map((i, n) => (
        <Item key={n} i={i} X={X} Y={Y} P={P} k={k} l={l} />
      ))}
    </svg>
  );
}

/** Fills first, then lines, then points and text on top. */
const layer = (i: FigureItem) =>
  i.t === 'axes' ? 1 : 'shade' in i && i.shade ? 0 : i.t === 'dot' ? 3 : i.t === 'text' ? 4 : 2;

function Text({ x, y, s, pos }: { x: number; y: number; s: string; pos?: string }) {
  const dx = pos?.includes('e') ? 6 : pos?.includes('w') ? -6 : 0;
  const dy = pos?.includes('n') ? -6 : pos?.includes('s') ? 6 : 0;
  return (
    <text
      x={x + dx}
      y={y + dy}
      fontSize={FONT}
      fill="currentColor"
      stroke="none"
      textAnchor={dx > 0 ? 'start' : dx < 0 ? 'end' : 'middle'}
      dominantBaseline={dy < 0 ? 'auto' : dy > 0 ? 'hanging' : 'central'}
      // single letters are variables or points: italic, as in formulas
      fontStyle={/^[A-Za-z][₀-₉′']*$/.test(s) ? 'italic' : undefined}
    >
      {s}
    </text>
  );
}

const DASH = '5 4';

function Item({
  i,
  X,
  Y,
  P,
  k,
  l,
}: {
  i: FigureItem;
  X: (x: number) => number;
  Y: (y: number) => number;
  P: (p: Pt) => string;
  k: number;
  l: Loc;
}) {
  switch (i.t) {
    case 'seg': {
      const [x1, y1, x2, y2] = [X(i.a[0]), Y(i.a[1]), X(i.b[0]), Y(i.b[1])];
      const a = Math.atan2(y2 - y1, x2 - x1);
      const h = (d: number) => `${r2(x2 - 8 * Math.cos(a + d))},${r2(y2 - 8 * Math.sin(a + d))}`;
      return (
        <>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeDasharray={i.dash ? DASH : undefined}
            strokeWidth={i.bold ? 2.5 : undefined}
          />
          {i.arrow && <polyline points={`${h(0.4)} ${x2},${y2} ${h(-0.4)}`} />}
        </>
      );
    }
    case 'poly':
      return (
        <polygon
          points={i.p.map(P).join(' ')}
          strokeDasharray={i.dash ? DASH : undefined}
          {...shade(i.shade)}
        />
      );
    case 'circle':
      return (
        <circle
          cx={X(i.c[0])}
          cy={Y(i.c[1])}
          r={r2(i.r * k)}
          strokeDasharray={i.dash ? DASH : undefined}
          {...shade(i.shade)}
        />
      );
    case 'arc': {
      const from = i.from ?? 0;
      const to = i.to ?? 360;
      if (to - from >= 360)
        return (
          <ellipse
            cx={X(i.c[0])}
            cy={Y(i.c[1])}
            rx={r2(i.rx * k)}
            ry={r2(i.ry * k)}
            strokeDasharray={i.dash ? DASH : undefined}
          />
        );
      const at = (d: number): Pt => [
        i.c[0] + i.rx * Math.cos((d * Math.PI) / 180),
        i.c[1] + i.ry * Math.sin((d * Math.PI) / 180),
      ];
      return (
        <path
          d={`M${P(at(from))} A${r2(i.rx * k)},${r2(i.ry * k)} 0 ${to - from > 180 ? 1 : 0} 0 ${P(at(to))}`}
          strokeDasharray={i.dash ? DASH : undefined}
          strokeWidth={i.bold ? 2.5 : undefined}
        />
      );
    }
    case 'curve':
      return i.shade ? (
        <polygon points={i.p.map(P).join(' ')} {...shade(true)} stroke="none" />
      ) : (
        <polyline
          points={i.p.map(P).join(' ')}
          strokeWidth={2}
          strokeDasharray={i.dash ? DASH : undefined}
        />
      );
    case 'dot':
      return (
        <circle
          cx={X(i.at[0])}
          cy={Y(i.at[1])}
          r={3}
          className={i.open ? 'fill-card' : undefined}
          fill={i.open ? undefined : 'currentColor'}
        />
      );
    case 'text':
      return (
        <Text
          x={X(i.at[0])}
          y={Y(i.at[1])}
          s={typeof i.s === 'string' ? i.s : i.s[l]}
          pos={i.pos}
        />
      );
    case 'angle':
    case 'right': {
      const v = [X(i.v[0]), Y(i.v[1])] as const;
      const dir = (p: Pt) => Math.atan2(Y(p[1]) - v[1], X(p[0]) - v[0]);
      const a = dir(i.a);
      let d = dir(i.b) - a;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      const on = (w: number, r: number) =>
        `${r2(v[0] + r * Math.cos(w))},${r2(v[1] + r * Math.sin(w))}`;
      if (i.t === 'right') {
        const c = `${r2(v[0] + 9 * (Math.cos(a) + Math.cos(a + d)))},${r2(v[1] + 9 * (Math.sin(a) + Math.sin(a + d)))}`;
        return <polyline points={`${on(a, 9)} ${c} ${on(a + d, 9)}`} strokeWidth={1} />;
      }
      const n = i.n ?? 1;
      const R = 34 + (Math.abs(d) < 0.6 ? 12 : 0);
      return (
        <>
          {Array.from({ length: n }, (_, q) => (
            <path
              key={q}
              d={`M${on(a, 16 + 4 * q)} A${16 + 4 * q},${16 + 4 * q} 0 0 ${d > 0 ? 1 : 0} ${on(a + d, 16 + 4 * q)}`}
              strokeWidth={1}
            />
          ))}
          {i.s && (
            <Text
              x={r2(v[0] + R * Math.cos(a + d / 2))}
              y={r2(v[1] + R * Math.sin(a + d / 2))}
              s={i.s}
            />
          )}
        </>
      );
    }
    case 'tick': {
      const [x1, y1, x2, y2] = [X(i.a[0]), Y(i.a[1]), X(i.b[0]), Y(i.b[1])];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
      const n = i.n ?? 1;
      return (
        <>
          {Array.from({ length: n }, (_, q) => {
            const o = (q - (n - 1) / 2) * 4;
            const [cx, cy] = [(x1 + x2) / 2 + ux * o, (y1 + y2) / 2 + uy * o];
            return (
              <line
                key={q}
                x1={r2(cx - uy * 5)}
                y1={r2(cy + ux * 5)}
                x2={r2(cx + uy * 5)}
                y2={r2(cy - ux * 5)}
              />
            );
          })}
        </>
      );
    }
    case 'axes': {
      const steps = (a: number, b: number, s: number) =>
        Array.from({ length: Math.floor(b / s) - Math.ceil(a / s) + 1 }, (_, q) =>
          r2((Math.ceil(a / s) + q) * s),
        );
      const [x0, x1] = i.x;
      const [y0, y1] = i.y;
      const ox = Math.min(Math.max(0, x0), x1);
      const oy = Math.min(Math.max(0, y0), y1);
      const num = (v: number) =>
        (l === 'en' ? String(v) : String(v).replace('.', ',')).replace('-', '−');
      return (
        <>
          {i.grid && (
            <g strokeWidth={0.6} opacity={0.3}>
              {steps(x0, x1, i.grid).map((x) => (
                <line key={`x${x}`} x1={X(x)} y1={Y(y0)} x2={X(x)} y2={Y(y1)} />
              ))}
              {steps(y0, y1, i.grid).map((y) => (
                <line key={`y${y}`} x1={X(x0)} y1={Y(y)} x2={X(x1)} y2={Y(y)} />
              ))}
            </g>
          )}
          <g strokeWidth={1}>
            <Item
              i={{ t: 'seg', a: [x0, oy], b: [x1, oy], arrow: true }}
              X={X}
              Y={Y}
              P={P}
              k={k}
              l={l}
            />
            <Item
              i={{ t: 'seg', a: [ox, y0], b: [ox, y1], arrow: true }}
              X={X}
              Y={Y}
              P={P}
              k={k}
              l={l}
            />
          </g>
          <Text x={X(x1)} y={Y(oy)} s={i.xl ?? 'x'} pos="se" />
          <Text x={X(ox)} y={Y(y1)} s={i.yl ?? 'y'} pos="nw" />
          {i.num && (
            <g fontSize={11}>
              {steps(x0, x1, i.num)
                .filter((x) => x !== ox && x < x1)
                .map((x) => (
                  <text
                    key={x}
                    x={X(x)}
                    y={Y(oy) + 13}
                    fontSize={11}
                    fill="currentColor"
                    stroke="none"
                    textAnchor="middle"
                  >
                    {num(x)}
                  </text>
                ))}
              {steps(y0, y1, i.num)
                .filter((y) => y !== oy && y < y1)
                .map((y) => (
                  <text
                    key={y}
                    x={X(ox) - 5}
                    y={Y(y)}
                    fontSize={11}
                    fill="currentColor"
                    stroke="none"
                    textAnchor="end"
                    dominantBaseline="central"
                  >
                    {num(y)}
                  </text>
                ))}
            </g>
          )}
        </>
      );
    }
  }
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const shade = (on?: boolean) => (on ? { className: 'fill-primary/20' } : {});
