import { redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { JoinError, joinGroup } from '@/lib/services/groups';

/** Invite link: /join/CODE → joins the group and opens homework. */
export default async function Join({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  let target: string;
  try {
    const g = await joinGroup(user.id, code);
    target = `joined=${encodeURIComponent(g.name)}`;
  } catch (e) {
    if (!(e instanceof JoinError)) throw e;
    target =
      e.code === 'needs_plan' ? `needsPlan=${encodeURIComponent(e.groupName ?? '')}` : 'invalid=1';
  }
  redirect(`/${locale}/homework?${target}`);
}
