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
  else {
    // concept lessons share the progress table under a "c:" key
    const key = source.kind === 'concept' ? `c:${source.id}` : source.id;
    await db.stageProgress.upsert({
      where: { userId_topicId: { userId: user.id, topicId: key } },
      update: { step, completed },
      create: { userId: user.id, topicId: key, step, completed },
    });
  }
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

/** Wrong answer to a lesson check → the teacher's detour (simpler example + a new check), or null. */
export async function remedialAction(
  source: StageSource,
  locale: string,
  step: number,
  picked: number,
) {
  const user = await requireUser();
  const { remedialFor } = await import('@/lib/services/remedial');
  const l = (['uz', 'ru', 'en'].includes(locale) ? locale : 'uz') as 'uz' | 'ru' | 'en';
  return remedialFor(
    user.id,
    {
      kind: source.kind === 'course' ? 'course' : source.kind === 'concept' ? 'concept' : 'topic',
      id: String(source.id).slice(0, 100),
    },
    l,
    Math.max(0, Math.floor(Number(step) || 0)),
    Math.max(0, Math.floor(Number(picked) || 0)),
  );
}
