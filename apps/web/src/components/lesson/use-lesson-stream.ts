'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Lesson } from '@mathuz/ai';
import type { LessonEvent } from '@/app/api/lesson/[topicId]/route';

export interface LessonState {
  lesson: Lesson;
  cached: boolean;
  done: boolean;
  /** basic (knowledge-base) lesson because the plan has no AI lesson for this topic */
  basic?: string;
}

const empty = (): Lesson => ({
  title: '',
  intro: '',
  steps: [],
  examples: [],
  checks: [],
  summary: '',
});

/** Consumes the NDJSON lesson stream and builds the lesson progressively. */
export function useLessonStream(topicId: string, locale: string, variant: number) {
  const [state, setState] = useState<LessonState>({ lesson: empty(), cached: false, done: false });
  const [error, setError] = useState<
    { kind: 'limit'; limit: number; reason?: string } | { kind: 'error' } | null
  >(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setState({ lesson: empty(), cached: false, done: false });
    const res = await fetch(`/api/lesson/${topicId}?locale=${locale}&variant=${variant}`);
    if (res.status === 429) {
      const j = (await res.json()) as { limit: number; reason?: string };
      setError({ kind: 'limit', limit: j.limit, reason: j.reason });
      setLoading(false);
      return;
    }
    if (!res.ok || !res.body) {
      setError({ kind: 'error' });
      setLoading(false);
      return;
    }
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split('\n');
      buf = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.trim()) continue;
        const ev = JSON.parse(line) as LessonEvent;
        setState((s) => apply(s, ev));
        if (ev.type === 'error') setError({ kind: 'error' });
      }
    }
    setLoading(false);
  }, [topicId, locale, variant]);

  useEffect(() => {
    void load();
  }, [load]);

  return { ...state, error, loading, reload: load };
}

function apply(s: LessonState, ev: LessonEvent): LessonState {
  const l = s.lesson;
  switch (ev.type) {
    case 'meta':
      return { ...s, cached: ev.cached, basic: ev.basic, lesson: { ...l, title: ev.title } };
    case 'intro':
      return { ...s, lesson: { ...l, intro: ev.text } };
    case 'step':
      return {
        ...s,
        lesson: { ...l, steps: [...l.steps, { heading: ev.heading, text: ev.text }] },
      };
    case 'example':
      return { ...s, lesson: { ...l, examples: [...l.examples, ev.example] } };
    case 'check':
      return { ...s, lesson: { ...l, checks: [...l.checks, ev.check] } };
    case 'summary':
      return { ...s, lesson: { ...l, summary: ev.text } };
    case 'done':
      return { ...s, done: true };
    default:
      return s;
  }
}
