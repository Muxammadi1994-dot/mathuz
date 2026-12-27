'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireLearner } from '@/lib/auth/guard';
import { LEX_GRADES, reviewLexCard, saveSatGoal, type LexGrade } from '@/lib/services/sat';
import { todayUtc } from '@/lib/utils';

const goalSchema = z.object({
  target: z.coerce.number().int().min(400).max(800),
  examOn: z.iso.date(),
  minutesPerDay: z.coerce.number().int().min(20).max(240),
});

export async function saveGoalAction(form: FormData) {
  const user = await requireLearner();
  const locale = await getLocale();
  const picked = String(form.get('examOn') ?? '');
  const g = goalSchema.safeParse({
    target: form.get('target'),
    examOn: picked === 'other' ? form.get('examOther') : picked,
    minutesPerDay: form.get('minutesPerDay'),
  });
  const days = g.success ? (Date.parse(g.data.examOn) - todayUtc().getTime()) / 86_400_000 : 0;
  if (!g.success || days < 1 || days > 366) redirect(`/${locale}/sat?bad=1`);
  await saveSatGoal(user.id, g.data);
  revalidatePath(`/${locale}/sat`);
  redirect(`/${locale}/sat`);
}

export async function reviewCardAction(termId: string, grade: string) {
  const user = await requireLearner();
  if (!(grade in LEX_GRADES)) throw new Error('invalid grade');
  await reviewLexCard(user.id, termId, grade as LexGrade);
}
