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

  private async fadeIn(els: Element[], instant: boolean) {
    if (instant) return;
    for (const o of [15, 40, 70, 100]) {
      await this.checkpoint();
      for (const el of els) this.replace({ ...el, opacity: o, version: el.version + o } as Element);
      await sleep(60);
    }
  }

  private async formulaImage(latex: string, color: string, instant: boolean) {
    const res = await fetch(
      `/api/formula?tex=${encodeURIComponent(latex)}&color=${encodeURIComponent(color)}`,
    );
    if (!res.ok) {
      const els = this.add([
        label({ x: NOTES_X, y: this.cursorY }, latex, { ...DEFAULT_STYLE, strokeColor: color }, 22),
      ]);
      this.cursorY += 34;
      return this.fadeIn(els, instant);
    }
    const svg = await res.text();
    const dataURL =
      `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}` as BinaryFileData['dataURL'];
    const fileId =
      `f${Date.now()}${Math.random().toString(36).slice(2, 6)}` as BinaryFileData['id'];
    this.api.addFiles([{ id: fileId, dataURL, mimeType: 'image/svg+xml', created: Date.now() }]);
    const scale = 1.25;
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
        opacity: instant ? 100 : 0,
      } as Skel,
    ]);
    this.cursorY += h + LINE_GAP;
    await this.fadeIn(els, instant);
  }

  /** Runs one action. */
  async run(a: BoardAction, instant = false) {
    await this.checkpoint();
    const color = ('color' in a && a.color) || DEFAULT_STYLE.strokeColor;
    const s = { ...DEFAULT_STYLE, strokeColor: color };
    switch (a.type) {
      case 'write':
        if (a.text.includes('$')) return this.formulaImage(lineToLatex(a.text), color, instant);
        {
          const els = this.add([
            {
              ...label({ x: NOTES_X, y: this.cursorY }, a.text, s, 24),
              opacity: instant ? 100 : 0,
            },
          ]);
          this.cursorY += 36;
          return this.fadeIn(els, instant);
        }
      case 'formula':
        return this.formulaImage(a.latex, this.opts.formulaColor ?? color, instant);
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
    const gap = actions.length
      ? Math.max(120, Math.min(1500, targetMs / (actions.length + 1) - 500))
      : 0;
    for (const a of actions) {
      await this.run(a);
      this.follow();
      await sleep(gap);
    }
  }

  /** Keeps the whole current page in view (like a camera following the teacher). */
  follow(animate = true) {
    const els = this.api.getSceneElements();
    if (els.length)
      this.api.scrollToContent(els, {
        fitToViewport: true,
        viewportZoomFactor: 0.85,
        animate,
        duration: 400,
        maxZoom: 1.4,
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
