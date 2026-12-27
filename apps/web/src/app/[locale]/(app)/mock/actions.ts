'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { requireLearner } from '@/lib/auth/guard';
import { isErrorType } from '@/lib/sat-review';
import {
  MockLimitError,
  saveMockAnswer,
  setMockError,
  startMock,
  submitMockModule,
} from '@/lib/services/mock';

export async function startMockAction(mockTestId: string) {
  const user = await requireLearner();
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

export async function saveMockAnswerAction(
  resultId: string,
  questionId: string,
  response: string,
  ms?: number,
) {
  const user = await requireLearner();
  await saveMockAnswer(user.id, resultId, questionId, response, ms);
}

/** The learner says why a question was lost (language, concept, calculation, time). */
export async function setMockErrorAction(resultId: string, questionId: string, type: string) {
  const user = await requireLearner();
  if (isErrorType(type)) await setMockError(user.id, resultId, questionId, type);
}

export async function submitMockModuleAction(resultId: string) {
  const user = await requireLearner();
  const s = await submitMockModule(user.id, resultId);
  return s.module;
}
