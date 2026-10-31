'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { db } from '@/lib/db';
import { requireUser } from '@/lib/auth/guard';
import { TRACK_SLUGS } from '@mathuz/content';

const schema = z.object({
  locale: z.enum(['uz', 'ru', 'en']),
  trackSlug: z.enum(TRACK_SLUGS),
  grade: z.coerce.number().int().min(1).max(11).optional(),
  target: z.string().trim().max(20).optional(),
});

export async function completeOnboarding(form: FormData) {
  const user = await requireUser();
  const d = schema.parse({
    locale: form.get('locale'),
    trackSlug: form.get('trackSlug'),
    grade: form.get('grade') || undefined,
    target: form.get('target') || undefined,
  });
  await db.profile.update({
    where: { userId: user.id },
    data: {
      locale: d.locale,
      trackSlug: d.trackSlug,
      grade: d.grade,
      goal: d.target ? `${d.trackSlug}:${d.target}` : d.trackSlug,
      onboarded: true,
    },
  });
  redirect(`/${d.locale}/dashboard`);
}
