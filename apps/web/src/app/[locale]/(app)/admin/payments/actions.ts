'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { markRefunded } from '@/lib/payments/order';

export async function markRefundedAction(id: string) {
  await requireUser(['admin']);
  await markRefunded(id);
  revalidatePath(`/${await getLocale()}/admin/payments`);
}
