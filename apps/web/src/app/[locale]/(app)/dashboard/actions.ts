'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { START_HIDDEN_COOKIE } from '@/lib/services/onboarding';

/** Hides the getting-started checklist (it can be reopened from the guide). */
export async function hideStartAction() {
  await requireUser();
  (await cookies()).set(START_HIDDEN_COOKIE, '1', {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  revalidatePath(`/${await getLocale()}/dashboard`);
}
