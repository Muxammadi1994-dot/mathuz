'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { MockLimitError } from '@/lib/services/mock';
import { saveExamAnswer, startExam, submitExam } from '@/lib/services/exam';

export async function startExamAction(slug: string) {
  const user = await requireUser(['student']);
  const locale = await getLocale();
  let id: string;
  try {
    id = (await startExam(user.id, slug)).id;
  } catch (e) {
    if (e instanceof MockLimitError) redirect(`/${locale}/mock?limit=1`);
    throw e;
  }
  redirect(`/${locale}/exam/run/${id}`);
}

export async function saveExamAnswerAction(resultId: string, questionId: string, response: string) {
  const user = await requireUser(['student']);
  await saveExamAnswer(user.id, resultId, questionId, response);
}

export async function submitExamAction(resultId: string): Promise<string> {
  const user = await requireUser(['student']);
  await submitExam(user.id, resultId);
  return 'done';
}

/** Student picks a program as their goal (used by the dashboard plan and the learning path). */
export async function chooseProgramAction(slug: string) {
  const user = await requireUser(['student']);
  if (await db.track.findFirst({ where: { slug, status: 'published' } }))
    await db.profile.update({ where: { userId: user.id }, data: { trackSlug: slug } });
  revalidatePath(`/${await getLocale()}/programs`);
}
