'use server';

import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { isLearner } from '@/lib/auth/roles';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { isParentOf } from '@/lib/services/family';
import { paymentMode } from '@/lib/payments';
import {
  PromoError,
  cancelSubscription,
  subscribe,
  withdrawRequest,
} from '@/lib/services/subscriptions';

/** Who a plan is for: the signed-in student or teacher themselves, or a child of the signed-in parent. */
async function planOwner(studentId: string) {
  const user = await requireUser();
  const allowed = isLearner(user.role)
    ? studentId === user.id
    : await isParentOf(user.id, studentId);
  if (!allowed) throw new Error('forbidden');
  const profile = await db.profile.findUnique({
    where: { userId: studentId },
    select: { trackSlug: true },
  });
  return { id: studentId, trackSlug: profile?.trackSlug ?? null, parent: user.role === 'parent' };
}

export async function subscribeAction(productId: string, studentId: string, form: FormData) {
  const owner = await planOwner(studentId);
  const locale = await getLocale();
  try {
    await subscribe(
      owner.id,
      productId,
      String(form.get('trackSlug') || '') || owner.trackSlug,
      String(form.get('promo') ?? '').slice(0, 64),
    );
  } catch (e) {
    if (!(e instanceof PromoError)) throw e;
    const p = await db.product.findUnique({ where: { id: productId }, select: { slug: true } });
    const q = new URLSearchParams({ promoError: e.code, promoFor: p?.slug ?? '' });
    if (owner.parent) q.set('child', owner.id);
    redirect(`/${locale}/plans?${q}`);
  }
  revalidatePath(`/${locale}/plans`);
  // an order: straight to its payment buttons
  if (paymentMode() !== 'instant')
    redirect(`/${locale}/plans${owner.parent ? `?child=${owner.id}` : ''}#pay`);
}

export async function withdrawRequestAction(userProductId: string, studentId: string) {
  const owner = await planOwner(studentId);
  await withdrawRequest(owner.id, userProductId);
  revalidatePath(`/${await getLocale()}/plans`);
}

export async function cancelSubscriptionAction(userProductId: string, studentId: string) {
  const owner = await planOwner(studentId);
  await cancelSubscription(owner.id, userProductId);
  revalidatePath(`/${await getLocale()}/plans`);
}
