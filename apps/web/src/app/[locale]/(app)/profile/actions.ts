'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import { requireUser } from '@/lib/auth/guard';
import { env } from '@/lib/env';
import { paymentProvider } from '@/lib/payments';

export async function choosePlanAction(form: FormData) {
  const user = await requireUser();
  const tier = z.enum(['free', 'plus', 'pro']).parse(form.get('tier'));
  const locale = await getLocale();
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
