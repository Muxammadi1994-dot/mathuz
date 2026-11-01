'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { enqueueAndStart } from '@/lib/jobs/queue';
import { LESSON_JOB } from '@/lib/services/lesson-engine';
import '@/lib/jobs/handlers';

const back = async () => revalidatePath(`/${await getLocale()}/admin/lessons`);

export async function toggleShowcaseAction(id: string) {
  await requireUser(['admin']);
  const l = await db.lesson.findUniqueOrThrow({ where: { id } });
  await db.lesson.update({ where: { id }, data: { showcase: !l.showcase } });
  await back();
}

/** Writes the lesson again (the old one stays visible until the new one is ready). */
export async function rewriteLessonAction(id: string) {
  const admin = await requireUser(['admin']);
  const l = await db.lesson.findUniqueOrThrow({ where: { id } });
  const depth = l.level.startsWith('board-deep') ? 'deep' : 'full';
  await enqueueAndStart(
    LESSON_JOB,
    { topicId: l.topicId, locale: l.locale, depth, userId: admin.id },
    { createdBy: admin.id },
  );
  await back();
}

export async function deleteLessonAction(id: string) {
  await requireUser(['admin']);
  await db.lesson.delete({ where: { id } });
  await back();
}
