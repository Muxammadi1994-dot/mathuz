'use client';

import '@/components/board/excalidraw-assets';
import '@excalidraw/excalidraw/index.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Excalidraw, convertToExcalidrawElements } from '@excalidraw/excalidraw';
import type { BinaryFiles, ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import { GRID } from '@/components/board/geometry';
import { GeometryLayer } from '@/components/board/geometry-layer';

type Elements = ReturnType<ExcalidrawImperativeAPI['getSceneElements']>;

export interface LiveBoardHandle {
  addText: (text: string) => void;
}

const LANG: Record<string, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en' };
const POLL_MS = 1000;

/**
 * Shared real-time whiteboard: pushes local element changes (debounced) and polls the server revision.
 * Remote elements are reconciled element-by-element (higher version wins), like Excalidraw collaboration.
 */
export function LiveBoard({
  roomId,
  locale,
  handle,
}: {
  roomId: string;
  locale: string;
  /** Receives imperative helpers (passed as a plain prop: refs don't cross next/dynamic). */
  handle?: { current: LiveBoardHandle | null };
}) {
  const t = useTranslations('live');
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null);
  const [canDraw, setCanDraw] = useState(false);
  const [synced, setSynced] = useState(false);
  const rev = useRef(-1);
  const lastSent = useRef(new Map<string, number>());
  const pushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const applying = useRef(false);

  const push = useCallback(async () => {
    if (!api) return;
    const changed = api
      .getSceneElementsIncludingDeleted()
      .filter((e) => lastSent.current.get(e.id) !== e.version);
    if (changed.length === 0) return;
    changed.forEach((e) => lastSent.current.set(e.id, e.version));
    await fetch(`/api/live/${roomId}/board`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ elements: changed, files: api.getFiles() }),
    }).catch(() => changed.forEach((e) => lastSent.current.delete(e.id)));
  }, [api, roomId]);

  useEffect(() => {
    if (!api) return;
    let stop = false;
    const tick = async () => {
      try {
        const res = await fetch(`/api/live/${roomId}/board?rev=${rev.current}`, {
          cache: 'no-store',
        });
        if (res.status === 200) {
          const s = (await res.json()) as {
            rev: number;
            elements?: Elements;
            files?: BinaryFiles;
            canDraw: boolean;
            unchanged?: boolean;
          };
          setCanDraw(s.canDraw);
          if (s.unchanged || !s.elements) {
            setSynced(true);
            if (!stop) setTimeout(tick, POLL_MS);
            return;
          }
          rev.current = s.rev;
          const local = new Map(api.getSceneElementsIncludingDeleted().map((e) => [e.id, e]));
          const remoteNewer = s.elements.filter((e) => {
            const l = local.get(e.id);
            return (
              !l ||
              e.version > l.version ||
              (e.version === l.version && e.versionNonce < l.versionNonce)
            );
          });
          if (remoteNewer.length) {
            applying.current = true;
            remoteNewer.forEach((e) => lastSent.current.set(e.id, e.version));
            const merged = new Map(local);
            remoteNewer.forEach((e) => merged.set(e.id, e));
            api.addFiles(Object.values(s.files ?? {}));
            api.updateScene({ elements: [...merged.values()] });
            applying.current = false;
          }
        }
        setSynced(true);
      } catch {
        setSynced(false);
      }
      if (!stop) setTimeout(tick, POLL_MS);
    };
    void tick();
    return () => {
      stop = true;
    };
  }, [api, roomId]);

  useEffect(() => {
    if (!handle) return;
    handle.current = {
      addText: (text: string) => {
        if (!api) return;
        const { scrollX, scrollY, zoom } = api.getAppState();
        const els = convertToExcalidrawElements([
          {
            type: 'text',
            x: -scrollX + 40 / zoom.value,
            y: -scrollY + 40 / zoom.value,
            text,
            fontSize: 20,
            strokeColor: '#1971c2',
          },
        ]);
        api.updateScene({ elements: [...api.getSceneElements(), ...els] });
        void push();
      },
    };
  }, [api, push, handle]);

  return (
    <div className="space-y-1">
      <p
        className="text-xs text-muted-foreground"
        data-testid="live-sync"
        data-candraw={canDraw ? '1' : '0'}
      >
        {synced ? t('synced') : t('connecting')} {!canDraw && `· ${t('readOnly')}`}
      </p>
      <GeometryLayer
        api={canDraw ? api : null}
        onInserted={() => void push()}
        className="h-[60vh] min-h-[380px]"
      >
        <div
          className="h-full overflow-hidden rounded-xl border border-border"
          data-testid="live-canvas"
        >
          <Excalidraw
            excalidrawAPI={setApi}
            langCode={LANG[locale] ?? 'en'}
            viewModeEnabled={!canDraw}
            gridModeEnabled
            initialData={{ appState: { gridSize: GRID } }}
            onChange={() => {
              if (applying.current || !canDraw) return;
              if (pushTimer.current) clearTimeout(pushTimer.current);
              pushTimer.current = setTimeout(() => void push(), 300);
            }}
          />
        </div>
      </GeometryLayer>
    </div>
  );
}
