'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { cancelSubscription, subscribe } from '@/lib/services/subscriptions';

export async function subscribeAction(productId: string, form: FormData) {
  const user = await requireUser(['student']);
  await subscribe(user.id, productId, String(form.get('trackSlug') || '') || user.trackSlug);
  revalidatePath(`/${await getLocale()}/plans`);
}

export async function cancelSubscriptionAction(userProductId: string) {
  const user = await requireUser(['student']);
  await cancelSubscription(user.id, userProductId);
  revalidatePath(`/${await getLocale()}/plans`);
}
