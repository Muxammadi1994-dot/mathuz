'use client';

/**
 * Executes AI "board scripts" on an Excalidraw canvas like a teacher: text and formulas appear line by line in a
 * notes column, figures are drawn stroke by stroke in a figure box next to them (grid units, origin at the box
 * center, y up). Supports instant replay (to restore the board when a lesson is resumed mid-way).
 */
import { convertToExcalidrawElements } from '@excalidraw/excalidraw';
import type { BinaryFileData, ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import type { BoardAction } from '@mathuz/ai';
import {
  GRID_PX,
  arcPoints,
  direction,
  plotFunction,
  type Pt,
} from '@/components/board/geometry-tools';
import {
  DEFAULT_STYLE,
  axes,
  dot,
  label,
  polyline,
  type Skel,
} from '@/components/board/geometry-elements';
import { lineToLatex } from './line-latex';

type Element = ReturnType<ExcalidrawImperativeAPI['getSceneElements']>[number];

const G = GRID_PX;
const NOTES_X = 0;
const FIG_CX = 34 * G;
const FIG_HALF = 8 * G;
const LINE_GAP = 10;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class BoardRunner {
  private cursorY = 0;
  private figTop = 0;
  private figUsed = false;
  private gate: Promise<void> | null = null;
  /** bounds of the last written notes line (for underline / box) */
  private lastLine: { x: number; y: number; w: number; h: number } | null = null;
  private release: (() => void) | null = null;
  private cancelled = false;

  constructor(
    private readonly api: ExcalidrawImperativeAPI,
    private readonly opts: { formulaColor?: string } = {},
  ) {}

  pause() {
    if (!this.gate) this.gate = new Promise((r) => (this.release = r));
  }
  resume() {
    this.release?.();
    this.gate = null;
    this.release = null;
  }
  cancel() {
    this.cancelled = true;
    this.resume();
  }

  /** Clears the board and resets the layout (start of lesson / "newPage"). */
  reset() {
    this.lastLine = null;
    this.api.updateScene({ elements: [] });
    this.cursorY = 0;
    this.figTop = 0;
    this.figUsed = false;
  }

  /** Starts a new step: the figure box is aligned with the current notes line. */
  beginStep() {
    if (this.figUsed) this.cursorY = Math.max(this.cursorY, this.figTop + 2 * FIG_HALF + G);
    this.figTop = this.cursorY;
    this.figUsed = false;
  }

  private fig(p: readonly [number, number] | number[]): Pt {
    return { x: FIG_CX + (p[0] ?? 0) * G, y: this.figTop + FIG_HALF - (p[1] ?? 0) * G };
  }

  private add(els: Skel[]): Element[] {
    const created = convertToExcalidrawElements(els as never) as unknown as Element[];
    this.api.updateScene({ elements: [...this.api.getSceneElements(), ...created] });
    return created;
  }

  private replace(el: Element) {
    this.api.updateScene({
      elements: this.api.getSceneElements().map((e) => (e.id === el.id ? el : e)),
    });
  }

  private async checkpoint() {
    if (this.gate) await this.gate;
    if (this.cancelled) throw new DOMException('cancelled', 'AbortError');
  }

  /** Draws a polyline progressively (pen-like) unless `instant`. */
  private async strokes(pts: Pt[], color: string, instant: boolean, ms = 600, closed = false) {
    const [el] = this.add([polyline(pts, { ...DEFAULT_STYLE, strokeColor: color }, closed)]);
    if (instant || !el) return;
    const full = (el as unknown as { points: [number, number][] }).points;
    const frames = Math.min(24, full.length);
    for (let k = 1; k <= frames; k++) {
      await this.checkpoint();
      const n = Math.max(2, Math.round((full.length * k) / frames));
      this.replace({
        ...el,
        points: full.slice(0, n),
        version: el.version + k,
        versionNonce: Math.floor(Math.random() * 2 ** 31),
      } as Element);
      await sleep(ms / frames);
    }
    this.replace({ ...el, version: el.version + frames + 1 } as Element);
  }

  private remove(ids: string[]) {
    this.api.updateScene({
      elements: this.api.getSceneElements().filter((e) => !ids.includes(e.id)),
    });
  }

  /**
   * Pen-style writing: the line is revealed from left to right behind a moving pen, at a pace that matches the
   * length of what is written (a mask in the board's background colour slides away).
   */
  private async penWrite(els: Element[], instant: boolean, ms: number) {
    const box = bounds(els);
    if (box) this.lastLine = box;
    if (instant || !box) return;
    const bg = this.api.getAppState().viewBackgroundColor || '#ffffff';
    const pad = 3;
    const [mask, pen] = this.add([
      {
        type: 'rectangle',
        x: box.x - pad,
        y: box.y - pad,
        width: box.w + 2 * pad,
        height: box.h + 2 * pad,
        backgroundColor: bg,
        fillStyle: 'solid',
        strokeColor: 'transparent',
        strokeWidth: 1,
        roughness: 0,
      } as Skel,
      { type: 'text', x: box.x - 8, y: box.y + box.h - 26, text: '✏️', fontSize: 26 } as Skel,
    ]);
    if (!mask || !pen) return;
    const frames = Math.max(6, Math.min(80, Math.round(ms / 35)));
    for (let k = 1; k <= frames; k++) {
      await this.checkpoint();
      const p = k / frames;
      const left = box.x - pad + p * (box.w + 2 * pad);
      this.replace({
        ...mask,
        x: left,
        width: Math.max(1, (1 - p) * (box.w + 2 * pad)),
        version: mask.version + k,
      } as Element);
      this.replace({
        ...pen,
        x: left - 6,
        y: box.y + box.h - 26 + Math.sin(k * 1.7) * 3,
        version: pen.version + k,
      } as Element);
      await sleep(ms / frames);
    }
    this.remove([mask.id, pen.id]);
  }

  /** Writing time of a board line, ~ like a teacher's hand (clamped). */
  static writeMs(a: BoardAction): number {
    if (a.type === 'write') return Math.max(500, Math.min(3500, a.text.length * 55));
    if (a.type === 'formula') return Math.max(700, Math.min(4000, a.latex.length * 70));
    if (a.type === 'underline' || a.type === 'box') return 400;
    if (a.type === 'newPage' || a.type === 'point' || a.type === 'axes') return 150;
    return 700;
  }

  private async formulaImage(latex: string, color: string, instant: boolean, ms = 1500) {
    const res = await fetch(
      `/api/formula?tex=${encodeURIComponent(latex)}&color=${encodeURIComponent(color)}`,
    );
    if (!res.ok) {
      const els = this.add([
        label({ x: NOTES_X, y: this.cursorY }, latex, { ...DEFAULT_STYLE, strokeColor: color }, 22),
      ]);
      this.cursorY += 34;
      return this.penWrite(els, instant, ms);
    }
    const svg = await res.text();
    const dataURL =
      `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}` as BinaryFileData['dataURL'];
    const fileId =
      `f${Date.now()}${Math.random().toString(36).slice(2, 6)}` as BinaryFileData['id'];
    this.api.addFiles([{ id: fileId, dataURL, mimeType: 'image/svg+xml', created: Date.now() }]);
    const scale = 1.6;
    const w = Number(/width="([\d.]+)"/.exec(svg)?.[1] ?? 100) * scale;
    const h = Number(/height="([\d.]+)"/.exec(svg)?.[1] ?? 30) * scale;
    const els = this.add([
      {
        type: 'image',
        fileId,
        x: NOTES_X,
        y: this.cursorY,
        width: w,
        height: h,
      } as Skel,
    ]);
    this.cursorY += h + LINE_GAP;
    await this.penWrite(els, instant, ms);
  }

  /** Runs one action. */
  async run(a: BoardAction, instant = false) {
    await this.checkpoint();
    const color = ('color' in a && a.color) || DEFAULT_STYLE.strokeColor;
    const s = { ...DEFAULT_STYLE, strokeColor: color };
    switch (a.type) {
      case 'write':
        if (a.text.includes('$'))
          return this.formulaImage(lineToLatex(a.text), color, instant, BoardRunner.writeMs(a));
        {
          const els = this.add([label({ x: NOTES_X, y: this.cursorY }, a.text, s, 30)]);
          this.cursorY += 46;
          return this.penWrite(els, instant, BoardRunner.writeMs(a));
        }
      case 'formula':
        return this.formulaImage(
          a.latex,
          this.opts.formulaColor ?? color,
          instant,
          BoardRunner.writeMs(a),
        );
      case 'underline': {
        const b = this.lastLine;
        if (!b) return;
        const y = b.y + b.h + 3;
        return this.strokes(
          [
            { x: b.x - 2, y },
            { x: b.x + b.w * 0.5, y: y + 1.5 },
            { x: b.x + b.w + 4, y },
          ],
          a.color ?? '#e03131',
          instant,
          400,
        );
      }
      case 'box': {
        const b = this.lastLine;
        if (!b) return;
        const p = 6;
        return this.strokes(
          [
            { x: b.x - p, y: b.y - p },
            { x: b.x + b.w + p, y: b.y - p },
            { x: b.x + b.w + p, y: b.y + b.h + p },
            { x: b.x - p, y: b.y + b.h + p },
          ],
          a.color ?? '#e03131',
          instant,
          600,
          true,
        );
      }
      case 'line':
        this.figUsed = true;
        return this.strokes([this.fig(a.from), this.fig(a.to)], color, instant, 400);
      case 'circle': {
        this.figUsed = true;
        const c = this.fig(a.center);
        await this.strokes(arcPoints(c, a.r * G, 0, 360, 6), color, instant, 700);
        return;
      }
      case 'polygon': {
        this.figUsed = true;
        const pts = a.points.map((p) => this.fig(p));
        await this.strokes(pts, color, instant, 700, true);
        if (a.labels?.length) {
          const c = {
            x: pts.reduce((t, p) => t + p.x, 0) / pts.length,
            y: pts.reduce((t, p) => t + p.y, 0) / pts.length,
          };
          this.add(
            pts.flatMap((p, i) =>
              a.labels?.[i]
                ? [
                    dot(p, s),
                    label(
                      { x: p.x + (p.x - c.x) * 0.15 - 6, y: p.y + (p.y - c.y) * 0.15 - 10 },
                      a.labels[i]!,
                      s,
                      20,
                    ),
                  ]
                : [],
            ),
          );
        }
        return;
      }
      case 'point': {
        this.figUsed = true;
        const p = this.fig(a.at);
        this.add([dot(p, s, 4), label({ x: p.x + 6, y: p.y - 24 }, a.label, s, 20)]);
        return;
      }
      case 'angle': {
        this.figUsed = true;
        const v = this.fig(a.vertex);
        const A = this.fig(a.a);
        const B = this.fig(a.b);
        const d1 = direction(v, A);
        let sw = direction(v, B) - d1;
        if (sw > 180) sw -= 360;
        if (sw < -180) sw += 360;
        return this.strokes(arcPoints(v, 0.9 * G, d1, sw), '#e03131', instant, 300);
      }
      case 'axes':
        this.figUsed = true;
        this.add(
          axes({ x: FIG_CX, y: this.figTop + FIG_HALF }, FIG_HALF, FIG_HALF, {
            ...DEFAULT_STYLE,
            strokeColor: '#868e96',
          }),
        );
        return;
      case 'plot': {
        this.figUsed = true;
        const origin = { x: FIG_CX, y: this.figTop + FIG_HALF };
        const lines = plotFunction(a.expr, origin, -8, 8, G).map((l) =>
          l.filter((p) => Math.abs(p.y - origin.y) <= FIG_HALF),
        );
        for (const l of lines)
          if (l.length > 1) await this.strokes(l, a.color ?? '#1971c2', instant, 900);
        return;
      }
      case 'newPage':
        this.reset();
        return;
    }
  }

  /** Runs a step's actions spread over roughly `targetMs` (to keep pace with the voice). */
  async runStep(actions: BoardAction[], targetMs: number) {
    this.beginStep();
    const writing = actions.reduce((t, a) => t + BoardRunner.writeMs(a), 0);
    const gap = actions.length
      ? Math.max(120, Math.min(1500, (targetMs - writing) / (actions.length + 1)))
      : 0;
    for (const a of actions) {
      await this.run(a);
      this.follow();
      await sleep(gap);
    }
  }

  /**
   * Shows the board like a page of a notebook: a fixed zoom that fits the page width (notes column + figure box),
   * scrolled so the line being written stays in view (instead of zooming into a single line).
   */
  follow(_animate = true) {
    const st = this.api.getAppState();
    const width = st.width || 800;
    const height = st.height || 600;
    const left = NOTES_X - G;
    // fit what is actually on the page: notes only → their width; with a figure → up to the figure box
    const contentRight = this.api
      .getSceneElements()
      .reduce((m, e) => Math.max(m, e.x + Math.abs(e.width)), NOTES_X + 8 * G);
    const right = (this.figUsed ? Math.max(FIG_CX + FIG_HALF, contentRight) : contentRight) + G;
    const zoom = Math.max(0.25, Math.min(1.25, width / (right - left)));
    const bottom = Math.max(this.cursorY, this.figUsed ? this.figTop + 2 * FIG_HALF : 0) + 2 * G;
    const visible = height / zoom;
    const scrollY = bottom > visible - G ? -(bottom - visible + G) : G;
    this.api.updateScene({
      appState: { zoom: { value: zoom as never }, scrollX: -left + G / 2, scrollY },
    });
  }

  /** Re-draws earlier steps instantly (from the last newPage) when a lesson is resumed. */
  async replay(steps: { board: BoardAction[] }[]) {
    this.reset();
    let start = 0;
    steps.forEach((s, i) => {
      if (s.board.some((a) => a.type === 'newPage')) start = i;
    });
    for (const s of steps.slice(start)) {
      this.beginStep();
      const after = s.board.findIndex((a) => a.type === 'newPage');
      for (const a of after >= 0 ? s.board.slice(after) : s.board) await this.run(a, true);
    }
    this.follow(false);
  }
}

function bounds(els: Element[]): { x: number; y: number; w: number; h: number } | null {
  if (!els.length) return null;
  const xs = els.map((e) => e.x);
  const ys = els.map((e) => e.y);
  const x2 = els.map((e) => e.x + (e.width ?? 0));
  const y2 = els.map((e) => e.y + (e.height ?? 0));
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...x2) - x, h: Math.max(...y2) - y };
}
