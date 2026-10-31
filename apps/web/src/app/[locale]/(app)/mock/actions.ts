'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { MockLimitError, saveMockAnswer, startMock, submitMockModule } from '@/lib/services/mock';

export async function startMockAction(mockTestId: string) {
  const user = await requireUser(['student']);
  const locale = await getLocale();
  let id: string;
  try {
    id = (await startMock(user.id, mockTestId)).id;
  } catch (e) {
    if (e instanceof MockLimitError) redirect(`/${locale}/mock?limit=1`);
    throw e;
  }
  redirect(`/${locale}/mock/run/${id}`);
}

export async function saveMockAnswerAction(resultId: string, questionId: string, response: string) {
  const user = await requireUser(['student']);
  await saveMockAnswer(user.id, resultId, questionId, response);
}

export async function submitMockModuleAction(resultId: string) {
  const user = await requireUser(['student']);
  const s = await submitMockModule(user.id, resultId);
  return s.module;
}
