'use server';

import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { saveLegal } from '@/lib/legal';
import { OPERATOR_FIELDS, operatorSchema } from '@/lib/legal-operator';

export async function saveLegalAction(form: FormData) {
  await requireUser(['admin']);
  const locale = await getLocale();
  const d = operatorSchema.safeParse(
    Object.fromEntries(OPERATOR_FIELDS.map((k) => [k, String(form.get(k) ?? '')])),
  );
  if (!d.success)
    redirect(`/${locale}/admin/legal?state=error&field=${String(d.error.issues[0]?.path[0])}`);
  const publish = form.get('publish') === 'on';
  const { published } = await saveLegal(d.data, publish);
  redirect(`/${locale}/admin/legal?state=${publish && !published ? 'missing' : 'saved'}`);
}
