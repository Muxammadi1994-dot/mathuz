'use client';

import { useCallback, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { convertToExcalidrawElements, viewportCoordsToSceneCoords } from '@excalidraw/excalidraw';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import {
  Circle,
  Compass,
  Hexagon,
  LineChart,
  MousePointer2,
  Move3D,
  Ruler,
  Spline,
  Triangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  GRID_PX,
  angleAt,
  arcPoints,
  direction,
  dist,
  nextPointLabel,
  plotFunction,
  polygonAngles,
  regularPolygon,
  snap,
  snapAngle,
  sweep,
  toUnits,
  type Pt,
} from './geometry-tools';
import {
  DEFAULT_STYLE,
  axes,
  circle,
  dot,
  label,
  polyline,
  type Skel,
  type Style,
} from './geometry-elements';

export type GeoTool =
  | 'none'
  | 'ruler'
  | 'compass'
  | 'protractor'
  | 'polygon'
  | 'freePolygon'
  | 'point'
  | 'axes'
  | 'plot';

const TOOLS: { id: GeoTool; icon: typeof Ruler }[] = [
  { id: 'none', icon: MousePointer2 },
  { id: 'ruler', icon: Ruler },
  { id: 'compass', icon: Compass },
  { id: 'protractor', icon: Spline },
  { id: 'polygon', icon: Hexagon },
  { id: 'freePolygon', icon: Triangle },
  { id: 'point', icon: Circle },
  { id: 'axes', icon: Move3D },
  { id: 'plot', icon: LineChart },
];

type Phase =
  | { k: 'idle' }
  | { k: 'drag'; a: Pt; b: Pt } // ruler, polygon, compass radius
  | { k: 'arc'; c: Pt; r: number; start: number; sweep: number; cur: Pt } // compass sweeping
  | { k: 'ray2'; v: Pt; a: Pt; b: Pt } // protractor second ray
  | { k: 'poly'; pts: Pt[]; cur: Pt };

const COLORS = ['#1e1e1e', '#e03131', '#1971c2', '#2f9e44', '#f08c00', '#9c36b5'];

/**
 * Precision instruments on top of Excalidraw (SPEC-2 §1): ruler, compass (arc/circle), protractor, regular polygons,
 * free polygons (triangles…) with measurements, labelled points, coordinate axes and function graphs.
 * The layer only captures the pointer while a tool is active; results become normal Excalidraw elements.
 */
export function GeometryLayer({
  api,
  onInserted,
  children,
  className,
}: {
  api: ExcalidrawImperativeAPI | null;
  onInserted?: () => void;
  /** The Excalidraw canvas; the instrument overlay is laid over it. */
  children: React.ReactNode;
  className?: string;
}) {
  const t = useTranslations('geo');
  const [tool, setTool] = useState<GeoTool>('none');
  const [phase, setPhase] = useState<Phase>({ k: 'idle' });
  const [sides, setSides] = useState(6);
  const [grid, setGrid] = useState(true);
  const [measures, setMeasures] = useState(true);
  const [color, setColor] = useState(COLORS[0]!);
  const [expr, setExpr] = useState('x^2 - 2');
  const [plotError, setPlotError] = useState(false);
  const axesOrigin = useRef<Pt | null>(null);
  const layer = useRef<HTMLDivElement | null>(null);
  const style: Style = { ...DEFAULT_STYLE, strokeColor: color };

  /** client → scene coordinates, with grid snapping (Alt disables snapping). */
  const toScene = useCallback(
    (e: { clientX: number; clientY: number; altKey?: boolean }): Pt => {
      if (!api) return { x: 0, y: 0 };
      const st = api.getAppState();
      const p = viewportCoordsToSceneCoords({ clientX: e.clientX, clientY: e.clientY }, st);
      return snap(p, grid && !e.altKey);
    },
    [api, grid],
  );

  /** scene → layer-local CSS pixels (for the live preview). */
  const toView = (p: Pt): Pt => {
    if (!api || !layer.current) return p;
    const st = api.getAppState();
    const rect = layer.current.getBoundingClientRect();
    return {
      x: (p.x + st.scrollX) * st.zoom.value + st.offsetLeft - rect.left,
      y: (p.y + st.scrollY) * st.zoom.value + st.offsetTop - rect.top,
    };
  };

  const insert = (els: Skel[]) => {
    if (!api || els.length === 0) return;
    api.updateScene({
      elements: [...api.getSceneElements(), ...convertToExcalidrawElements(els as never)],
    });
    onInserted?.();
  };

  const usedLabels = () =>
    new Set(
      (api?.getSceneElements() ?? [])
        .filter((e) => e.type === 'text')
        .map((e) => (e as unknown as { text: string }).text)
        .filter((x) => x.length <= 3),
    );

  const finishPolygon = (pts: Pt[]) => {
    if (pts.length < 2) return setPhase({ k: 'idle' });
    const els: Skel[] = [polyline(pts, style, pts.length > 2)];
    const used = usedLabels();
    const c = {
      x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
      y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
    };
    const angles = polygonAngles(pts);
    pts.forEach((p, i) => {
      const name = nextPointLabel(used);
      used.add(name);
      const away = { x: p.x + (p.x - c.x) * 0.12 - 6, y: p.y + (p.y - c.y) * 0.12 - 10 };
      els.push(dot(p, style), label(away, name, style, 18));
      if (measures && pts.length > 2)
        els.push(
          label(
            { x: p.x + (c.x - p.x) * 0.22 - 10, y: p.y + (c.y - p.y) * 0.22 - 8 },
            `${angles[i]}°`,
            { ...style, strokeColor: '#868e96' },
            12,
          ),
        );
    });
    if (measures)
      pts.forEach((p, i) => {
        if (pts.length === 2 && i === 1) return;
        const q = pts[(i + 1) % pts.length]!;
        els.push(
          label(
            { x: (p.x + q.x) / 2 + 4, y: (p.y + q.y) / 2 + 2 },
            String(toUnits(dist(p, q))),
            { ...style, strokeColor: '#1971c2' },
            12,
          ),
        );
      });
    insert(els);
    setPhase({ k: 'idle' });
  };

  const down = (e: React.PointerEvent) => {
    if (!api || tool === 'none') return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const p = toScene(e);
    if (tool === 'point') {
      const name = nextPointLabel(usedLabels());
      insert([dot(p, style, 4), label({ x: p.x + 6, y: p.y - 22 }, name, style, 18)]);
      return;
    }
    if (tool === 'axes') {
      const st = api.getAppState();
      const hw = Math.min(400, (st.width / st.zoom.value) * 0.4);
      const hh = Math.min(300, (st.height / st.zoom.value) * 0.4);
      axesOrigin.current = p;
      insert(
        axes(p, Math.round(hw / GRID_PX) * GRID_PX, Math.round(hh / GRID_PX) * GRID_PX, style),
      );
      return;
    }
    if (tool === 'plot') return;
    if (phase.k === 'arc') return; // finishes on pointer up
    if (phase.k === 'ray2') {
      const { v, a } = phase;
      const b = e.shiftKey ? snapAngle(v, p) : p;
      const ang = angleAt(a, v, b);
      const d1 = direction(v, a);
      let sw = direction(v, b) - d1;
      if (sw > 180) sw -= 360;
      if (sw < -180) sw += 360;
      const r = Math.min(40, dist(v, a) / 2, dist(v, b) / 2);
      const mid = arcPoints(v, r + 14, d1 + sw / 2, 0)[0]!;
      insert([
        polyline([a, v, b], style),
        polyline(arcPoints(v, r, d1, sw), { ...style, strokeWidth: 1 }),
        label({ x: mid.x - 12, y: mid.y - 8 }, `${ang}°`, style, 14),
      ]);
      setPhase({ k: 'idle' });
      return;
    }
    if (tool === 'freePolygon') {
      if (phase.k === 'poly') {
        const first = phase.pts[0]!;
        if (phase.pts.length >= 3 && dist(first, p) < 12) return finishPolygon(phase.pts);
        setPhase({ k: 'poly', pts: [...phase.pts, p], cur: p });
      } else setPhase({ k: 'poly', pts: [p], cur: p });
      return;
    }
    setPhase({ k: 'drag', a: p, b: p });
  };

  const move = (e: React.PointerEvent) => {
    if (tool === 'none') return;
    const raw = toScene(e);
    setPhase((ph) => {
      if (ph.k === 'drag') return { ...ph, b: e.shiftKey ? snapAngle(ph.a, raw) : raw };
      if (ph.k === 'arc')
        return { ...ph, cur: raw, sweep: sweep(ph.start, direction(ph.c, raw), ph.sweep) };
      if (ph.k === 'ray2') return { ...ph, b: e.shiftKey ? snapAngle(ph.v, raw) : raw };
      if (ph.k === 'poly') return { ...ph, cur: raw };
      return ph;
    });
  };

  const up = () => {
    if (phase.k === 'drag') {
      const { a, b } = phase;
      if (dist(a, b) < 4) return setPhase({ k: 'idle' });
      if (tool === 'ruler') {
        const els: Skel[] = [polyline([a, b], style)];
        if (measures)
          els.push(
            label(
              { x: (a.x + b.x) / 2 + 6, y: (a.y + b.y) / 2 - 22 },
              String(toUnits(dist(a, b))),
              { ...style, strokeColor: '#1971c2' },
              14,
            ),
          );
        insert(els);
        setPhase({ k: 'idle' });
      } else if (tool === 'polygon') {
        finishPolygon(regularPolygon(a, b, sides));
      } else if (tool === 'compass') {
        // radius set → now sweep the pencil leg around the needle
        setPhase({ k: 'arc', c: a, r: dist(a, b), start: direction(a, b), sweep: 0, cur: b });
      } else if (tool === 'protractor') {
        setPhase({ k: 'ray2', v: a, a: b, b });
      }
      return;
    }
    if (phase.k === 'arc') {
      const { c, r, start, sweep: sw } = phase;
      if (Math.abs(sw) < 3) return; // keep waiting for the sweep gesture
      const els: Skel[] = [
        Math.abs(sw) >= 355 ? circle(c, r, style) : polyline(arcPoints(c, r, start, sw), style),
        dot(c, { ...style, strokeColor: '#868e96' }, 2),
      ];
      if (measures)
        els.push(
          label(
            { x: c.x + 6, y: c.y + 4 },
            `r = ${toUnits(r)}`,
            { ...style, strokeColor: '#1971c2' },
            12,
          ),
        );
      insert(els);
      setPhase({ k: 'idle' });
    }
  };

  const plot = () => {
    if (!api) return;
    try {
      const st = api.getAppState();
      const origin =
        axesOrigin.current ??
        snap(
          viewportCoordsToSceneCoords(
            { clientX: st.offsetLeft + st.width / 2, clientY: st.offsetTop + st.height / 2 },
            st,
          ),
          true,
        );
      if (!axesOrigin.current) {
        axesOrigin.current = origin;
        insert(axes(origin, 400, 280, style));
      }
      const lines = plotFunction(expr, origin, -20, 20).map((l) =>
        l.filter((p) => Math.abs(p.y - origin.y) <= 300),
      );
      const els: Skel[] = lines
        .filter((l) => l.length > 1)
        .map((l) =>
          polyline(l, { ...style, strokeColor: color === COLORS[0] ? '#1971c2' : color }),
        );
      if (els.length === 0) throw new Error('empty');
      els.push(
        label(
          { x: origin.x + 220, y: origin.y - 290 },
          `y = ${expr}`,
          { ...style, strokeColor: color === COLORS[0] ? '#1971c2' : color },
          16,
        ),
      );
      insert(els);
      setPlotError(false);
    } catch {
      setPlotError(true);
    }
  };

  const active = tool !== 'none' && tool !== 'plot';
  const v = (p: Pt) => toView(p);
  const z = api?.getAppState().zoom.value ?? 1;

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1"
        role="toolbar"
        aria-label={t('toolbar')}
        data-testid="geo-toolbar"
      >
        {TOOLS.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTool(id);
              setPhase({ k: 'idle' });
            }}
            aria-pressed={tool === id}
            title={t(id)}
            aria-label={t(id)}
            data-testid={`geo-${id}`}
            className={cn(
              'rounded-md p-1.5',
              tool === id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        {COLORS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setColor(c)}
            aria-label={c}
            className={cn(
              'h-5 w-5 rounded-full border',
              color === c ? 'ring-2 ring-primary' : 'border-border',
            )}
            style={{ background: c }}
          />
        ))}
        <label className="ml-1 flex items-center gap-1 text-xs">
          <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} />{' '}
          {t('snap')}
        </label>
        <label className="flex items-center gap-1 text-xs">
          <input
            type="checkbox"
            checked={measures}
            onChange={(e) => setMeasures(e.target.checked)}
          />{' '}
          {t('measures')}
        </label>
        {tool === 'polygon' && (
          <label className="flex items-center gap-1 text-xs">
            {t('sides')}
            <input
              type="number"
              min={3}
              max={12}
              value={sides}
              onChange={(e) => setSides(Math.max(3, Math.min(12, Number(e.target.value) || 3)))}
              className="h-7 w-12 rounded border border-border bg-card px-1"
              data-testid="geo-sides"
            />
          </label>
        )}
        {tool === 'plot' && (
          <span className="flex items-center gap-1 text-xs">
            y =
            <input
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              className={cn(
                'h-7 w-40 rounded border bg-card px-1 font-mono',
                plotError ? 'border-danger' : 'border-border',
              )}
              aria-label="y = f(x)"
              data-testid="geo-expr"
              onKeyDown={(e) => e.key === 'Enter' && plot()}
            />
            <button
              type="button"
              onClick={plot}
              className="rounded bg-primary px-2 py-1 text-primary-foreground"
              data-testid="geo-plot-draw"
            >
              {t('draw')}
            </button>
          </span>
        )}
        {tool === 'freePolygon' && phase.k === 'poly' && (
          <button
            type="button"
            onClick={() => finishPolygon(phase.pts)}
            className="rounded bg-primary px-2 py-1 text-xs text-primary-foreground"
            data-testid="geo-finish"
          >
            {t('finish')}
          </button>
        )}
      </div>
      <p className="text-xs text-muted-foreground" data-testid="geo-hint">
        {t(`hint.${tool}`)}
      </p>
      <div className={cn('relative', className)}>
        {children}
        {active && (
          <div
            ref={layer}
            className="absolute inset-0 z-10 cursor-crosshair touch-none"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onDoubleClick={() => phase.k === 'poly' && finishPolygon(phase.pts)}
            data-testid="geo-layer"
          >
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              <g stroke={color} fill="none" strokeWidth={1.5} strokeDasharray="6 4">
                {phase.k === 'drag' && tool !== 'polygon' && tool !== 'compass' && (
                  <line x1={v(phase.a).x} y1={v(phase.a).y} x2={v(phase.b).x} y2={v(phase.b).y} />
                )}
                {phase.k === 'drag' && tool === 'compass' && (
                  <>
                    <circle
                      cx={v(phase.a).x}
                      cy={v(phase.a).y}
                      r={dist(phase.a, phase.b) * z}
                      strokeOpacity={0.35}
                    />
                    <line x1={v(phase.a).x} y1={v(phase.a).y} x2={v(phase.b).x} y2={v(phase.b).y} />
                  </>
                )}
                {phase.k === 'drag' && tool === 'polygon' && (
                  <polygon
                    points={regularPolygon(phase.a, phase.b, sides)
                      .map((p) => `${v(p).x},${v(p).y}`)
                      .join(' ')}
                  />
                )}
                {phase.k === 'arc' && (
                  <>
                    <circle
                      cx={v(phase.c).x}
                      cy={v(phase.c).y}
                      r={phase.r * z}
                      strokeOpacity={0.25}
                    />
                    <polyline
                      points={arcPoints(phase.c, phase.r, phase.start, phase.sweep)
                        .map((p) => `${v(p).x},${v(p).y}`)
                        .join(' ')}
                      strokeDasharray="0"
                      strokeWidth={2}
                    />
                  </>
                )}
                {phase.k === 'ray2' && (
                  <polyline
                    points={[phase.a, phase.v, phase.b].map((p) => `${v(p).x},${v(p).y}`).join(' ')}
                  />
                )}
                {phase.k === 'poly' && (
                  <polyline
                    points={[...phase.pts, phase.cur].map((p) => `${v(p).x},${v(p).y}`).join(' ')}
                  />
                )}
              </g>
            </svg>
            {phase.k !== 'idle' && (
              <div
                className="pointer-events-none absolute left-2 top-2 rounded bg-card/90 px-2 py-1 font-mono text-xs shadow"
                data-testid="geo-readout"
              >
                {phase.k === 'drag' &&
                  tool === 'ruler' &&
                  `${toUnits(dist(phase.a, phase.b))} · ${Math.round(direction(phase.a, phase.b))}°`}
                {phase.k === 'drag' &&
                  tool === 'compass' &&
                  `r = ${toUnits(dist(phase.a, phase.b))}`}
                {phase.k === 'drag' &&
                  tool === 'polygon' &&
                  `n = ${sides}, R = ${toUnits(dist(phase.a, phase.b))}`}
                {phase.k === 'drag' &&
                  tool === 'protractor' &&
                  `${Math.round(direction(phase.a, phase.b))}°`}
                {phase.k === 'arc' &&
                  `r = ${toUnits(phase.r)} · ${Math.round(Math.abs(phase.sweep))}°`}
                {phase.k === 'ray2' && `∠ = ${angleAt(phase.a, phase.v, phase.b)}°`}
                {phase.k === 'poly' &&
                  `${phase.pts.length} · ${toUnits(dist(phase.pts.at(-1)!, phase.cur))}`}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
