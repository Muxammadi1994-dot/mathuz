'use server';

import { requireUser } from '@/lib/auth/guard';
import type { StageSource } from '@/lib/services/stage';
import { saveCourseProgress } from '@/lib/services/courses';
import { db } from '@/lib/db';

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
