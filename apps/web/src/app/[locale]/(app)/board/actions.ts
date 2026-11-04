'use server';

import { redirect } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { getAiProvider, AiRefusalError, reviewWhiteboard, type WhiteboardReview } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { AiLimitError, assertWithinLimit, recordUsage } from '@/lib/ai/usage';
import { createBoard, saveBoard, type BoardScene } from '@/lib/services/whiteboard';
import { loc } from '@/lib/utils';

export async function createBoardAction(form: FormData) {
  const user = await requireUser();
  const questionId = String(form.get('questionId') ?? '') || undefined;
  let context: { questionId: string; stem: unknown } | undefined;
  if (questionId) {
    const q = await db.question.findUnique({
      where: { id: questionId },
      select: { id: true, stem: true },
    });
    if (q) context = { questionId: q.id, stem: q.stem };
  }
  const title =
    String(form.get('title') ?? '').trim() || (await getTranslations('board'))('untitled');
  const b = await createBoard(user.id, title, context as never);
  redirect(`/${await getLocale()}/board/${b.id}`);
}

export async function saveBoardAction(id: string, scene: BoardScene, title?: string) {
  const user = await requireUser();
  await saveBoard(user.id, id, scene, title);
}

/** Sends the board snapshot to Claude vision and returns line-by-line feedback (SPEC 5.4). */
export async function reviewBoardAction(
  id: string,
  pngBase64: string,
): Promise<
  | { ok: true; review: WhiteboardReview }
  | { ok: false; error: 'limit' | 'too_large' | 'refused'; reason?: string }
> {
  const user = await requireUser();
  if (pngBase64.length > 5_000_000) return { ok: false, error: 'too_large' };
  const board = await db.whiteboard.findFirst({ where: { id, userId: user.id } });
  if (!board) throw new Error('not_found');
  try {
    await assertWithinLimit(user.id);
  } catch (e) {
    if (e instanceof AiLimitError) return { ok: false, error: 'limit', reason: e.reason };
    throw e;
  }
  const locale = (await getLocale()) as 'uz' | 'ru' | 'en';
  const ctx = board.context as { stem?: unknown } | null;
  try {
    const res = await reviewWhiteboard(getAiProvider(), {
      locale,
      imageBase64: pngBase64,
      problem: ctx?.stem ? loc(ctx.stem, locale) : undefined,
    });
    await recordUsage(user.id, res.usage);
    return { ok: true, review: res.data };
  } catch (e) {
    if (e instanceof AiRefusalError) return { ok: false, error: 'refused' };
    throw e;
  }
}
