'use client';

import { useKeepLang } from '@/lib/hooks/keep-lang';
import '@/components/board/excalidraw-assets';
import '@excalidraw/excalidraw/index.css';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { PenLine, Eye } from 'lucide-react';
import { Excalidraw } from '@excalidraw/excalidraw';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import { GRID } from '@/components/board/geometry';

const LANG: Record<string, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en' };

/**
 * The teacher's board on the right side of the stage. It is a clean page while the teacher writes; the student
 * can switch on the drawing tools to work on it themselves.
 */
export default function StageBoard({
  locale,
  onApi,
}: {
  locale: string;
  onApi: (api: ExcalidrawImperativeAPI) => void;
}) {
  const t = useTranslations('stage');
  const [draw, setDraw] = useState(false);
  useKeepLang(locale);
  return (
    <div className="relative h-full w-full">
      <button
        type="button"
        onClick={() => setDraw((d) => !d)}
        className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full border border-border bg-card/90 px-3 py-1 text-xs shadow-sm hover:bg-muted"
        aria-pressed={draw}
        data-testid="board-draw-toggle"
      >
        {draw ? (
          <Eye className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <PenLine className="h-3.5 w-3.5" aria-hidden />
        )}
        {/* a phone shows the icon only: the label covered the board's title */}
        <span className="sr-only sm:not-sr-only">{draw ? t('watch') : t('draw')}</span>
      </button>
      <Excalidraw
        excalidrawAPI={onApi}
        langCode={LANG[locale] ?? 'en'}
        viewModeEnabled={!draw}
        gridModeEnabled
        // follows the site theme (Excalidraw's dark mode keeps the teacher's colours readable)
        theme={
          typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
            ? 'dark'
            : 'light'
        }
        initialData={{
          appState: {
            gridSize: GRID,
            viewBackgroundColor: '#ffffff',
            zoom: { value: 0.8 as never },
            scrollX: 40,
            scrollY: 40,
          },
        }}
      />
    </div>
  );
}
