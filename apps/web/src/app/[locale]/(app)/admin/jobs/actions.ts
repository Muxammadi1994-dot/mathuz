'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import '@/lib/jobs/handlers';
import { processDue, retryJob } from '@/lib/jobs/queue';

export async function processNowAction() {
  await requireUser(['admin']);
  await processDue(25);
  revalidatePath(`/${await getLocale()}/admin/jobs`);
}

export async function retryJobAction(id: string) {
  await requireUser(['admin']);
  await retryJob(id);
  revalidatePath(`/${await getLocale()}/admin/jobs`);
}
