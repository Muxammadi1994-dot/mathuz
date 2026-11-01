'use server';

import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import {
  getHint,
  getSolution,
  pickNextQuestion,
  submitAnswer,
  toPublic,
  type PublicQuestion,
  type SubmitResult,
} from '@/lib/services/practice';

export async function nextQuestionAction(
  skillId: string,
  excludeId?: string,
): Promise<PublicQuestion | null> {
  const user = await requireUser();
  const q = await pickNextQuestion(user.id, skillId, excludeId);
  return q ? toPublic(q, await getLocale()) : null;
}

const submitSchema = z.object({
  questionId: z.string().min(1),
  response: z.string().max(300),
  hintsUsed: z.number().int().min(0).max(3),
  durationMs: z.number().int().min(0).optional(),
});

export async function submitAnswerAction(
  input: z.infer<typeof submitSchema>,
): Promise<SubmitResult> {
  const user = await requireUser();
  const d = submitSchema.parse(input);
  return submitAnswer({ userId: user.id, ...d, locale: await getLocale() });
}

export async function hintAction(questionId: string, index: number): Promise<string | null> {
  await requireUser();
  return getHint(questionId, Math.max(0, Math.min(2, index)), await getLocale());
}

export async function solutionAction(questionId: string) {
  await requireUser();
  return getSolution(questionId, await getLocale());
}

export async function socraticAction(
  questionId: string,
  studentAnswer: string,
): Promise<{ message: string } | { error: 'limit'; reason?: string }> {
  const user = await requireUser();
  const { socraticHelp } = await import('@/lib/services/tutor');
  const { AiLimitError } = await import('@/lib/ai/usage');
  try {
    const r = await socraticHelp({
      userId: user.id,
      questionId,
      studentAnswer: studentAnswer.slice(0, 300),
      locale: (await getLocale()) as 'uz' | 'ru' | 'en',
    });
    return { message: r.message };
  } catch (e) {
    if (e instanceof AiLimitError) return { error: 'limit', reason: e.reason };
    throw e;
  }
}
