'use server';

import { requireUser } from '@/lib/auth/guard';
import type { StageSource } from '@/lib/services/stage';
import { saveCourseProgress } from '@/lib/services/courses';
import { db } from '@/lib/db';
import { assignLessonHomework, noteConfused } from '@/lib/services/review';

/** Persists "where the lesson stopped" so the AI teacher continues from there next time (SPEC-2 §4). */
export async function saveStageProgressAction(
  source: StageSource,
  step: number,
  completed: boolean,
) {
  const user = await requireUser();
  if (source.kind === 'course') await saveCourseProgress(user.id, source.id, step, completed);
  else
    await db.stageProgress.upsert({
      where: { userId_topicId: { userId: user.id, topicId: source.id } },
      update: { step, completed },
      create: { userId: user.id, topicId: source.id, step, completed },
    });
}

/** End of a lesson: a student gets a personal homework on the lesson's concepts (no AI cost). */
export async function finishLessonAction(source: StageSource, locale: string) {
  const user = await requireUser();
  if (user.role !== 'student') return null;
  const a = await assignLessonHomework(user.id, source, locale);
  return a ? { id: a.id, count: a.questionIds.length } : null;
}

/** "I don't get it" in a lesson part: remembered and brought back at the start of the next lessons. */
export async function noteConfusedAction(
  source: StageSource,
  locale: string,
  part: { id: string; title: string; step: number },
) {
  const user = await requireUser();
  if (user.role !== 'student') return;
  await noteConfused(user.id, source, locale, {
    id: String(part.id).slice(0, 80),
    title: String(part.title).slice(0, 160),
    step: Math.max(0, Math.floor(Number(part.step) || 0)),
  });
}
