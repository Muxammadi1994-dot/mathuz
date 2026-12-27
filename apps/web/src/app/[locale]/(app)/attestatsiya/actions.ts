'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { requireLearner } from '@/lib/auth/guard';
import { ATT_SLUG } from '@/lib/attestation';
import { startExam } from '@/lib/services/exam';
import { MockLimitError } from '@/lib/services/mock';

/** Full 50-question mock; `past` fills it with past exam questions wherever the archive has one for the task. */
export async function startAttestationAction(past: boolean) {
  const user = await requireLearner();
  const locale = await getLocale();
  let id: string;
  try {
    id = (await startExam(user.id, ATT_SLUG, { preferTag: past ? 'past:' : undefined })).id;
  } catch (e) {
    if (e instanceof MockLimitError) redirect(`/${locale}/attestatsiya?limit=1`);
    throw e;
  }
  redirect(`/${locale}/exam/run/${id}`);
}
