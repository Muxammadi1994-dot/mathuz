'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createTts } from '@/lib/voice/client';
import { toSpeech, type SpeechLocale } from '@/lib/voice/math-speech';
import type { SpeechHandle, VoiceProviderId } from '@/lib/voice/types';
import type { Segment } from '@/components/lesson/segments';

export const SPEEDS = [0.75, 1, 1.25, 1.5] as const;

/**
 * Reads lesson segments aloud one by one and reports the active segment so the page can highlight it
 * (SPEC 5.1: the line being read is highlighted). Controls: play/pause, replay, prev/next, speed 0.75–1.5×.
 */
export function VoiceControls({
  segments,
  locale,
  ready,
  provider,
  onActive,
}: {
  segments: Segment[];
  locale: string;
  ready: boolean;
  provider: VoiceProviderId;
  onActive: (id: string | null) => void;
}) {
  const t = useTranslations('voice');
  const tts = useMemo(() => createTts(provider), [provider]);
  const [index, setIndex] = useState(0);
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [rate, setRate] = useState<number>(1);
  const handle = useRef<SpeechHandle | null>(null);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const stop = useCallback(() => {
    handle.current?.stop();
    handle.current = null;
  }, []);

  const playFrom = useCallback(
    (i: number) => {
      stop();
      const seg = segments[i];
      if (!seg) {
        setState('idle');
        onActive(null);
        return;
      }
      setIndex(i);
      setState('playing');
      onActive(seg.id);
      document
        .querySelector(`[data-segment="${seg.id}"]`)
        ?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const text = toSpeech(
        [seg.heading, seg.text].filter(Boolean).join('. '),
        locale as SpeechLocale,
      );
      handle.current = tts.speak(text, {
        locale: locale as SpeechLocale,
        rate: rateRef.current,
        onEnd: () => playFrom(i + 1),
      });
    },
    [segments, locale, tts, onActive, stop],
  );

  useEffect(() => stop, [stop]);

  const toggle = () => {
    if (state === 'idle') playFrom(index >= segments.length ? 0 : index);
    else if (state === 'playing') {
      handle.current?.pause();
      setState('paused');
    } else {
      handle.current?.resume();
      setState('playing');
    }
  };

  const changeRate = (r: number) => {
    setRate(r);
    handle.current?.setRate(r);
  };

  return (
    <div
      className="sticky top-14 z-20 flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card/95 p-2 shadow-sm backdrop-blur"
      data-testid="voice-controls"
      data-state={state}
      data-index={index}
    >
      <Button
        size="sm"
        onClick={toggle}
        disabled={!ready || segments.length === 0}
        data-testid="voice-play"
        aria-label={state === 'playing' ? t('pause') : t('play')}
      >
        {state === 'playing' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {state === 'playing' ? t('pause') : state === 'paused' ? t('resume') : t('play')}
      </Button>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => playFrom(Math.max(0, index - 1))}
        disabled={!ready}
        aria-label={t('prev')}
        title={t('prev')}
      >
        <SkipBack className="h-4 w-4" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => playFrom(index)}
        disabled={!ready}
        aria-label={t('replay')}
        title={t('replay')}
        data-testid="voice-replay"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => playFrom(index + 1)}
        disabled={!ready}
        aria-label={t('next')}
        title={t('next')}
      >
        <SkipForward className="h-4 w-4" />
      </Button>
      <label className="ml-auto flex items-center gap-1 text-sm">
        <span className="text-muted-foreground">{t('speed')}</span>
        <select
          value={rate}
          onChange={(e) => changeRate(Number(e.target.value))}
          className="h-8 rounded-md border border-border bg-card px-1"
          data-testid="voice-speed"
        >
          {SPEEDS.map((s) => (
            <option key={s} value={s}>
              {s}×
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
