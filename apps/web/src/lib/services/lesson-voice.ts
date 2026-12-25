import 'server-only';
import type { Locale } from '@mathuz/ai';
import { db } from '../db';
import { enqueue } from '../jobs/queue';
import { getOrCreateClip, missingClips } from '../voice/audio-cache';
import { toSpeech } from '../voice/math-speech';
import { voiceProvider } from '../voice/provider';

export const VOICE_JOB = 'voice.pregenerate';
/** One job works this long, then hands over to a fresh one, so lesson writing never waits for hours behind it. */
const SLICE_MS = 5 * 60_000;
/** This many failures in a row mean the voice service is down: the job fails and is retried by the queue. */
const MAX_FAILURES = 3;

/** The spoken texts of a stored board lesson — exactly what the stage player asks /api/tts for. */
export function lessonSpeech(content: unknown, locale: Locale): string[] {
  const steps = (content as { steps?: unknown } | null)?.steps;
  if (!Array.isArray(steps)) return [];
  return steps
    .map((s: { say?: unknown } | null) =>
      typeof s?.say === 'string' ? toSpeech(s.say, locale) : '',
    )
    .filter((t) => t.trim() && t.length <= 2000);
}

/** Texts of all stored lessons in a language, lesson by lesson (JSON is read in small pages: tens of KB each). */
async function* storedSpeech(locale: Locale): AsyncGenerator<string[]> {
  const take = 20;
  const pages = [
    (skip: number) =>
      db.lesson.findMany({
        where: { locale, level: { startsWith: 'board-' } },
        select: { contentJson: true },
        orderBy: { id: 'asc' },
        take,
        skip,
      }),
    (skip: number) =>
      db.conceptLesson.findMany({
        where: { locale },
        select: { contentJson: true },
        orderBy: { skillId: 'asc' },
        take,
        skip,
      }),
    (skip: number) =>
      db.courseLessonContent.findMany({
        where: { locale },
        select: { contentJson: true },
        orderBy: { lessonId: 'asc' },
        take,
        skip,
      }),
  ];
  for (const page of pages)
    for (let skip = 0; ; skip += take) {
      const rows = await page(skip);
      for (const r of rows) yield lessonSpeech(r.contentJson, locale);
      if (rows.length < take) break;
    }
}

/**
 * Speaks every stored lesson in advance on our own voice service, so no student waits for the first synthesis.
 * Only for the self-hosted voice: a paid provider is never called in bulk.
 */
export async function runVoiceJob(locale: Locale, sliceMs = SLICE_MS) {
  if (voiceProvider(locale) !== 'local') return { skipped: 'local voice is off for this language' };
  const until = Date.now() + sliceMs;
  let made = 0;
  let failedInRow = 0;
  let failed = 0;
  for await (const texts of storedSpeech(locale))
    for (const text of await missingClips(texts, locale, 'local')) {
      if (Date.now() > until) return { made, failed, continues: true };
      try {
        await getOrCreateClip(text, locale, 'local');
        made++;
        failedInRow = 0;
      } catch (e) {
        failed++;
        if (++failedInRow >= MAX_FAILURES) throw e;
      }
    }
  return { made, failed, continues: false };
}

/**
 * Queues the job for the worker unless it is already waiting or running. `after` = the finished slice that hands
 * over: it still holds its own dedupe key, so the next slice takes the other one.
 */
export async function startVoiceJob(locale: Locale, createdBy?: string, after?: string | null) {
  if (voiceProvider(locale) !== 'local') return null;
  const key = `${VOICE_JOB}:${locale}`;
  return enqueue(
    VOICE_JOB,
    { locale },
    { createdBy, dedupeKey: after === key ? `${key}:next` : key },
  );
}
