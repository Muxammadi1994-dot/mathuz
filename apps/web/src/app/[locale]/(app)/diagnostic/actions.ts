'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { DEFAULT_TRACK } from '@/lib/utils';
import { requireUser } from '@/lib/auth/guard';
import { answerDiagnostic, finishDiagnostic, startDiagnostic } from '@/lib/services/diagnostic';

export async function startDiagnosticAction() {
  const user = await requireUser(['student']);
  const s = await startDiagnostic(user.id, user.trackSlug ?? DEFAULT_TRACK);
  redirect(`/${await getLocale()}/diagnostic/${s.id}`);
}

export async function answerDiagnosticAction(
  sessionId: string,
  questionId: string,
  response: string,
) {
  const user = await requireUser(['student']);
  await answerDiagnostic(user.id, sessionId, questionId, response);
}

export async function finishDiagnosticAction(sessionId: string) {
  const user = await requireUser(['student']);
  await finishDiagnostic(user.id, sessionId);
  redirect(`/${await getLocale()}/diagnostic/${sessionId}`);
}
