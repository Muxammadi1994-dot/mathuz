'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { env } from '@/lib/env';
import { paymentMode, paymentProvider } from '@/lib/payments';

export async function choosePlanAction(form: FormData) {
  const user = await requireUser();
  const tier = z.enum(['free', 'plus', 'pro']).parse(form.get('tier'));
  const locale = await getLocale();
  // paid plans are chosen (and paid) on the plans page
  if (paymentMode() !== 'instant') redirect(`/${locale}/plans`);
  const { redirectUrl } = await paymentProvider().createCheckout(
    user.id,
    tier,
    `${env().NEXT_PUBLIC_APP_URL}/${locale}/profile`,
  );
  redirect(
    redirectUrl.startsWith(env().NEXT_PUBLIC_APP_URL)
      ? redirectUrl.slice(env().NEXT_PUBLIC_APP_URL.length)
      : redirectUrl,
  );
}

/** Changes the password; every other device is signed out. */
export async function changePasswordAction(
  _prev: unknown,
  form: FormData,
): Promise<{ ok: true } | { ok: false; error: 'wrong' | 'short' | 'limit' }> {
  const user = await requireUser();
  const current = String(form.get('current') ?? '');
  const next = String(form.get('next') ?? '');
  if (next.length < 8 || next.length > 200) return { ok: false, error: 'short' };
  const { rateLimit } = await import('@/lib/rate-limit');
  if (!rateLimit(`pw:${user.id}`, 5, 60_000)) return { ok: false, error: 'limit' };
  const { changePassword, AuthError } = await import('@/lib/auth/session');
  try {
    await changePassword(user.id, current, next);
    return { ok: true };
  } catch (e) {
    if (e instanceof AuthError) return { ok: false, error: 'wrong' };
    throw e;
  }
}
