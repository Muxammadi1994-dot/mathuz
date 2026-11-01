'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { enroll, studentPath } from '@/lib/services/path';
import { startDiagnostic } from '@/lib/services/diagnostic';

const settings = z.object({
  grade: z.coerce.number().int().min(1).max(11).nullable(),
  examDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable(),
  weeklyMinutes: z.coerce.number().int().min(30).max(1200),
});

export async function savePathSettingsAction(slug: string, form: FormData) {
  const user = await requireUser(['student']);
  const d = settings.parse({
    grade: form.get('grade') || null,
    examDate: form.get('examDate') || null,
    weeklyMinutes: form.get('weeklyMinutes') || 150,
  });
  await enroll(user.id, slug, {
    grade: d.grade,
    examDate: d.examDate ? new Date(`${d.examDate}T00:00:00Z`) : null,
    weeklyMinutes: d.weeklyMinutes,
  });
  revalidatePath(`/${await getLocale()}/path`);
}

/** Placement test over the concepts the path assumes known (earlier grades). */
export async function placementAction(slug: string) {
  const user = await requireUser(['student']);
  const { summary } = await studentPath(user.id, slug);
  const s = await startDiagnostic(user.id, slug, summary.toVerify);
  redirect(`/${await getLocale()}/diagnostic/${s.id}`);
}
