'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { recordError, resolveErrors } from '@/lib/errors';

const refresh = async () => revalidatePath(`/${await getLocale()}/admin/errors`);

/** Marks one fault (or, without an id, all of them) as dealt with. */
export async function resolveErrorsAction(id: string | null) {
  await requireUser(['admin']);
  await resolveErrors(id ? [id] : undefined);
  await refresh();
}

/** Shows that recording and the Telegram message work. */
export async function testErrorAction() {
  await requireUser(['admin']);
  await recordError({
    source: 'server',
    error: { message: 'Test: error tracking works' },
    path: '/admin/errors',
  });
  await refresh();
}
