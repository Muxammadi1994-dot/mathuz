'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { PromoError, cancelSubscription, subscribe } from '@/lib/services/subscriptions';

export async function subscribeAction(productId: string, form: FormData) {
  const user = await requireUser(['student']);
  const locale = await getLocale();
  try {
    await subscribe(
      user.id,
      productId,
      String(form.get('trackSlug') || '') || user.trackSlug,
      String(form.get('promo') ?? '').slice(0, 64),
    );
  } catch (e) {
    if (!(e instanceof PromoError)) throw e;
    const p = await db.product.findUnique({ where: { id: productId }, select: { slug: true } });
    redirect(`/${locale}/plans?promoError=${e.code}&promoFor=${encodeURIComponent(p?.slug ?? '')}`);
  }
  revalidatePath(`/${locale}/plans`);
}

export async function cancelSubscriptionAction(userProductId: string) {
  const user = await requireUser(['student']);
  await cancelSubscription(user.id, userProductId);
  revalidatePath(`/${await getLocale()}/plans`);
}
