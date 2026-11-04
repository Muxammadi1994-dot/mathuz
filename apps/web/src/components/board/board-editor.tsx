'use client';

import { useKeepLang } from '@/lib/hooks/keep-lang';
import { AiLimitNotice } from '@/components/plans/ai-limit-notice';

import '@/components/board/excalidraw-assets';
import '@excalidraw/excalidraw/index.css';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Excalidraw, convertToExcalidrawElements, exportToBlob } from '@excalidraw/excalidraw';
import type {
  BinaryFileData,
  BinaryFiles,
  ExcalidrawImperativeAPI,
} from '@excalidraw/excalidraw/types';
import { Bot, Download, FileDown, Plus, Sigma } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MathInput } from '@/components/math/math-input';
import { MathText } from '@/components/math/math-text';
import { cn } from '@/lib/utils';
import { reviewBoardAction, saveBoardAction } from '@/app/[locale]/(app)/board/actions';
import type { BoardScene } from '@/lib/services/whiteboard';
import type { WhiteboardReview } from '@mathuz/ai';
import { GRID, bounds, polylineLength, wrap } from './geometry';
import { GeometryLayer } from './geometry-layer';

type Elements = ReturnType<ExcalidrawImperativeAPI['getSceneElements']>;
type Skeleton = Parameters<typeof convertToExcalidrawElements>[0];

const LANG: Record<string, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en' };

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
    r.readAsDataURL(blob);
  });

export function BoardEditor({
  id,
  initialScene,
  locale,
  task,
  readOnly = false,
  onSceneChange,
}: {
  id: string;
  initialScene: BoardScene;
  locale: string;
  task?: string;
  readOnly?: boolean;
  /** Called with the current page elements (used by live lessons to broadcast). */
  onSceneChange?: (elements: Elements) => void;
}) {
  const t = useTranslations('board');
  useKeepLang(locale);
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null);
  const [pages, setPages] = useState(
    initialScene.pages.length ? initialScene.pages : [{ id: 'p1', elements: [] }],
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [status, setStatus] = useState<'saved' | 'saving'>('saved');
  const [measure, setMeasure] = useState<number | null>(null);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [tex, setTex] = useState('');
  const [review, setReview] = useState<WhiteboardReview | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastVersion = useRef<number>(-1);
  const [elementCount, setElementCount] = useState(0);
  const pagesRef = useRef(pages);
  pagesRef.current = pages;
  const dark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

  const snapshot = useCallback((): BoardScene => {
    const cur = api ? (api.getSceneElements() as unknown[]) : [];
    const ps = pagesRef.current.map((p, i) => (i === pageIdx ? { ...p, elements: cur } : p));
    return { pages: ps, files: (api?.getFiles() ?? initialScene.files) as Record<string, unknown> };
  }, [api, pageIdx, initialScene.files]);

  const scheduleSave = useCallback(() => {
    if (readOnly) return;
    setStatus('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      void saveBoardAction(id, snapshot()).then(() => setStatus('saved'));
    }, 1200);
  }, [id, snapshot, readOnly]);

  useEffect(() => () => void (saveTimer.current && clearTimeout(saveTimer.current)), []);

  const switchPage = (n: number) => {
    if (!api) return;
    const cur = api.getSceneElements() as unknown[];
    const next = pagesRef.current.map((p, i) => (i === pageIdx ? { ...p, elements: cur } : p));
    if (n >= next.length) next.push({ id: `p${Date.now()}`, elements: [] });
    setPages(next);
    setPageIdx(n);
    api.updateScene({ elements: next[n]!.elements as Elements });
    api.history.clear();
    setReview(null);
    scheduleSave();
  };

  const addElements = (skeleton: Skeleton) => {
    if (!api) return;
    api.updateScene({
      elements: [...api.getSceneElements(), ...convertToExcalidrawElements(skeleton)],
    });
    scheduleSave();
  };

  const insertFormula = async () => {
    if (!api || !tex.trim()) return;
    const res = await fetch(
      `/api/formula?tex=${encodeURIComponent(tex)}&color=${dark ? '%23e6e8ee' : '%231e1e1e'}`,
    );
    if (!res.ok) return;
    const svg = await res.text();
    const dataURL =
      `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}` as BinaryFileData['dataURL'];
    const fileId = `f${Date.now()}` as BinaryFileData['id'];
    api.addFiles([{ id: fileId, dataURL, mimeType: 'image/svg+xml', created: Date.now() }]);
    const w = Number(/width="([\d.]+)"/.exec(svg)?.[1] ?? 90);
    const h = Number(/height="([\d.]+)"/.exec(svg)?.[1] ?? 27);
    const { scrollX, scrollY, width, height, zoom } = api.getAppState();
    const cx = -scrollX + width / 2 / zoom.value;
    const cy = -scrollY + height / 2 / zoom.value;
    addElements([{ type: 'image', fileId, x: cx - w / 2, y: cy - h / 2, width: w, height: h }]);
    setTex('');
    setFormulaOpen(false);
  };

  const pageBlob = async () =>
    exportToBlob({
      elements: api!.getSceneElements(),
      appState: {
        ...api!.getAppState(),
        exportBackground: true,
        viewBackgroundColor: '#ffffff',
        exportWithDarkMode: false,
      },
      files: api!.getFiles(),
      mimeType: 'image/png',
      maxWidthOrHeight: 1600,
    });

  const showAi = () =>
    start(async () => {
      if (!api) return;
      setAiError(null);
      const b64 = await toBase64(await pageBlob());
      const r = await reviewBoardAction(id, b64);
      if (!r.ok) {
        setAiError(r.error === 'limit' ? `limit:${r.reason ?? ''}` : r.error);
        return;
      }
      setReview(r.review);
      // Put the AI comment onto the board next to the work, in red.
      const box = bounds(
        api.getSceneElements() as unknown as {
          x: number;
          y: number;
          width: number;
          height: number;
          isDeleted?: boolean;
        }[],
      );
      const header = r.review.firstErrorLine
        ? `🤖 ${t('errorLine', { n: r.review.firstErrorLine })}\n`
        : '🤖 ';
      addElements([
        {
          type: 'text',
          x: box.maxX + 40,
          y: box.minY,
          text: header + wrap(r.review.feedback.replace(/\$/g, '')),
          strokeColor: '#e03131',
          fontSize: 18,
        },
      ]);
    });

  const download = (blob: Blob, name: string) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const exportPdf = async () => {
    if (!api) return;
    const { jsPDF } = await import('jspdf');
    const scene = snapshot();
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    for (const [i, p] of scene.pages.entries()) {
      const blob = await exportToBlob({
        elements: p.elements as Elements,
        appState: { exportBackground: true, viewBackgroundColor: '#ffffff' },
        files: api.getFiles(),
        mimeType: 'image/png',
        maxWidthOrHeight: 1600,
      });
      const url = await new Promise<string>((r) => {
        const fr = new FileReader();
        fr.onload = () => r(String(fr.result));
        fr.readAsDataURL(blob);
      });
      const img = await new Promise<HTMLImageElement>((r) => {
        const im = new Image();
        im.onload = () => r(im);
        im.src = url;
      });
      if (i > 0) pdf.addPage();
      const pw = pdf.internal.pageSize.getWidth() - 40;
      const ph = pdf.internal.pageSize.getHeight() - 40;
      const s = Math.min(pw / img.width, ph / img.height);
      pdf.addImage(url, 'PNG', 20, 20, img.width * s, img.height * s);
    }
    pdf.save('onlinemath-board.pdf');
  };

  return (
    <div className="space-y-2">
      {task && (
        <div
          className="rounded-lg border border-border bg-card p-3 text-sm"
          data-testid="board-task"
        >
          <span className="font-medium">{t('task')}: </span>
          <MathText text={task} />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {pages.map((p, i) => (
          <button
            key={p.id}
            onClick={() => switchPage(i)}
            className={cn(
              'rounded-md border px-2 py-1 text-sm',
              i === pageIdx ? 'border-primary bg-accent text-primary' : 'border-border',
            )}
          >
            {t('page', { n: i + 1 })}
          </button>
        ))}
        {!readOnly && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => switchPage(pages.length)}
            aria-label={t('addPage')}
            title={t('addPage')}
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
        <span className="ml-auto text-xs text-muted-foreground" data-testid="board-status">
          {measure !== null ? t('measure', { len: measure }) : t('measureHint')} ·{' '}
          {status === 'saved' ? t('saved') : t('saving')}
        </span>
      </div>
      {!readOnly && (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setFormulaOpen((o) => !o)}
            data-testid="formula-btn"
          >
            <Sigma className="h-4 w-4" aria-hidden /> {t('formula')}
          </Button>
          <Button size="sm" onClick={showAi} disabled={pending || !api} data-testid="show-ai">
            <Bot className="h-4 w-4" aria-hidden /> {pending ? t('aiThinking') : t('showAi')}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={async () => api && download(await pageBlob(), 'onlinemath-board.png')}
          >
            <Download className="h-4 w-4" aria-hidden /> {t('exportPng')}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => void exportPdf()}>
            <FileDown className="h-4 w-4" aria-hidden /> {t('exportPdf')}
          </Button>
        </div>
      )}
      {formulaOpen && (
        <div className="flex items-start gap-2 rounded-lg border border-border bg-card p-2">
          <div className="flex-1">
            <MathInput value={tex} onChange={setTex} label={t('formula')} format="latex" />
          </div>
          <Button
            size="sm"
            onClick={() => void insertFormula()}
            disabled={!tex.trim()}
            data-testid="formula-insert"
          >
            {t('insert')}
          </Button>
        </div>
      )}
      {(review || aiError) && (
        <div
          className="rounded-lg border border-danger/40 bg-danger/5 p-3 text-sm"
          data-testid="ai-review"
          aria-live="polite"
        >
          <p className="mb-1 font-medium">{t('aiTitle')}</p>
          {aiError ? (
            aiError.startsWith('limit') ? (
              <AiLimitNotice reason={aiError.split(':')[1]} />
            ) : (
              <p className="text-warning">{t('aiError')}</p>
            )
          ) : (
            <>
              <p className="mb-2">
                {review!.firstErrorLine
                  ? t('errorLine', { n: review!.firstErrorLine })
                  : t('noError')}
              </p>
              <MathText as="p" text={review!.feedback} />
            </>
          )}
        </div>
      )}
      <GeometryLayer
        api={readOnly ? null : api}
        onInserted={scheduleSave}
        className="h-[70vh] min-h-[420px]"
      >
        <div
          className="h-full overflow-hidden rounded-xl border border-border"
          data-testid="board-canvas"
          data-elements={elementCount}
        >
          <Excalidraw
            excalidrawAPI={setApi}
            langCode={LANG[locale] ?? 'en'}
            theme={dark ? 'dark' : 'light'}
            gridModeEnabled
            viewModeEnabled={readOnly}
            initialData={{
              elements: (pages[0]?.elements ?? []) as Elements,
              files: initialScene.files as BinaryFiles,
              appState: { gridSize: GRID, gridModeEnabled: true },
            }}
            onChange={(elements, appState) => {
              const sel = Object.keys(appState.selectedElementIds ?? {});
              const el = sel.length === 1 ? elements.find((e) => e.id === sel[0]) : undefined;
              setMeasure(
                el && (el.type === 'line' || el.type === 'arrow')
                  ? polylineLength((el as unknown as { points: [number, number][] }).points)
                  : null,
              );
              // onChange also fires for cursor/selection updates: only save when elements really changed.
              const version = elements.reduce((acc, e) => acc + e.version, elements.length * 1e6);
              if (version === lastVersion.current) return;
              lastVersion.current = version;
              setElementCount(elements.filter((e) => !e.isDeleted).length);
              onSceneChange?.(elements);
              if (api) scheduleSave();
            }}
          />
        </div>
      </GeometryLayer>
    </div>
  );
}
