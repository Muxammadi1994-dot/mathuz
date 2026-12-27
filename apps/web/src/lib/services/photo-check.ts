import 'server-only';
import { AiRefusalError, getAiProvider, reviewWorkPhoto, type WorkPhotoReview } from '@mathuz/ai';
import { db } from '../db';
import { AiLimitError, assertWithinLimit, recordUsage } from '../ai/usage';
import { locList } from '../utils';
import { displayAnswer, inOpenExam, stemWithFigure } from './practice';

export type PhotoRef = { kind: 'question'; id: string } | { kind: 'book'; id: string };
export type PhotoMedia = 'image/png' | 'image/jpeg' | 'image/webp';
export type PhotoResult =
  | { ok: true; review: WorkPhotoReview }
  | { ok: false; error: 'limit' | 'too_large' | 'refused' | 'not_found'; reason?: string };

/** ~3.7 MB of image; the client shrinks photos to ≤1600 px JPEG first, which is far below this. */
export const MAX_PHOTO_BASE64 = 5_000_000;

/** The problem, its verified answer and the model solution — loaded on the server, never taken from the client. */
async function problemOf(ref: PhotoRef, locale: string) {
  if (ref.kind === 'question') {
    const q = await db.question.findUnique({ where: { id: ref.id } });
    if (!q) return null;
    return {
      problem: stemWithFigure(q, locale),
      answer: displayAnswer(q, locale),
      solution: locList(q.solutionSteps, locale),
    };
  }
  const p = await db.bookProblem.findUnique({ where: { id: ref.id } });
  if (!p) return null;
  return {
    problem: [p.statement, ...p.choices.map((c, i) => `${'ABCDEFGH'[i]}) ${c}`)].join('\n'),
    answer: p.answer,
    solution: p.steps,
  };
}

/** Checks a photo of a handwritten solution from the student's notebook (SPEC: "daftar rasmini tekshirish"). */
export async function checkWorkPhoto(
  userId: string,
  ref: PhotoRef,
  imageBase64: string,
  mediaType: PhotoMedia,
  locale: 'uz' | 'ru' | 'en',
): Promise<PhotoResult> {
  if (imageBase64.length > MAX_PHOTO_BASE64) return { ok: false, error: 'too_large' };
  if (ref.kind === 'question' && (await inOpenExam(userId, ref.id)))
    return { ok: false, error: 'not_found' };
  const p = await problemOf(ref, locale);
  if (!p) return { ok: false, error: 'not_found' };
  try {
    await assertWithinLimit(userId);
  } catch (e) {
    if (e instanceof AiLimitError) return { ok: false, error: 'limit', reason: e.reason };
    throw e;
  }
  try {
    const res = await reviewWorkPhoto(getAiProvider(), { locale, imageBase64, mediaType, ...p });
    await recordUsage(userId, res.usage);
    return { ok: true, review: res.data };
  } catch (e) {
    if (e instanceof AiRefusalError) return { ok: false, error: 'refused' };
    throw e;
  }
}
