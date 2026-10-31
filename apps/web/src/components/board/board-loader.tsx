'use client';

import dynamic from 'next/dynamic';

/** Excalidraw needs the browser (canvas, window) — load the editor on the client only. */
export const BoardEditorClient = dynamic(
  () => import('./board-editor').then((m) => m.BoardEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[70vh] animate-pulse rounded-xl border border-border bg-muted" />
    ),
  },
);
