'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { setSetting } from '@/lib/settings';

export async function setBudgetAction(form: FormData) {
  await requireUser(['admin']);
  const v = z.coerce.number().min(0).max(100_000).parse(form.get('budget'));
  await setSetting('ai.monthlyBudgetUsd', v);
  revalidatePath(`/${await getLocale()}/admin/usage`);
}
