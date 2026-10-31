'use client';

import '@excalidraw/excalidraw/index.css';
import { Excalidraw } from '@excalidraw/excalidraw';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import { GRID } from '@/components/board/geometry';

const LANG: Record<string, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en' };

/** The teacher's board on the right side of the stage. Students may also draw on it. */
export default function StageBoard({
  locale,
  onApi,
}: {
  locale: string;
  onApi: (api: ExcalidrawImperativeAPI) => void;
}) {
  return (
    <Excalidraw
      excalidrawAPI={onApi}
      langCode={LANG[locale] ?? 'en'}
      gridModeEnabled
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
  );
}
