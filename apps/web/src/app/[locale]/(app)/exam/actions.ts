'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { enroll } from '@/lib/services/path';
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

/** Student picks a program as their goal → their personal path is built from it. */
export async function chooseProgramAction(slug: string) {
  const user = await requireUser(['student']);
  await enroll(user.id, slug);
  redirect(`/${await getLocale()}/path`);
}
