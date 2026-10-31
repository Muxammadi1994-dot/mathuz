import { redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { joinGroup } from '@/lib/services/groups';

/** Invite link: /join/CODE → joins the group and opens homework. */
export default async function Join({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const g = await joinGroup(user.id, code);
  redirect(`/${locale}/homework?${g ? `joined=${encodeURIComponent(g.name)}` : 'invalid=1'}`);
}
