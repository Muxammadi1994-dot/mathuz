'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { joinGroup, submitAssignment } from '@/lib/services/groups';

export async function joinGroupAction(form: FormData) {
  const user = await requireUser(['student']);
  const code = String(form.get('code') ?? '');
  const g = await joinGroup(user.id, code);
  redirect(
    `/${await getLocale()}/homework?${g ? `joined=${encodeURIComponent(g.name)}` : 'invalid=1'}`,
  );
}

export async function submitAssignmentAction(
  assignmentId: string,
  answers: Record<string, string>,
) {
  const user = await requireUser(['student']);
  const parsed = z.record(z.string(), z.string().max(300)).parse(answers);
  await submitAssignment(user.id, assignmentId, parsed);
  redirect(`/${await getLocale()}/homework/${assignmentId}`);
}
