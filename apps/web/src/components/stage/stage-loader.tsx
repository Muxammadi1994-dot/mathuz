'use client';

import dynamic from 'next/dynamic';

/** The stage uses Excalidraw (browser-only) — render it on the client. */
export const StagePlayerClient = dynamic(
  () => import('./stage-player').then((m) => m.StagePlayer),
  {
    ssr: false,
    loading: () => <div className="h-[70vh] animate-pulse rounded-xl bg-muted" />,
  },
);
