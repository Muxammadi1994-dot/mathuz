import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getTeacherGroup } from '@/lib/services/groups';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { createLiveRoomAction } from '../actions';

export default async function NewLive({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ group?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin']);
  const group = await getTeacherGroup(user.id, user.role, (await searchParams).group ?? '');
  if (!group) notFound();
  const t = await getTranslations('live');
  return (
    <Card className="mx-auto max-w-md space-y-3">
      <CardTitle>
        {t('title')}: {group.name}
      </CardTitle>
      <form action={createLiveRoomAction} className="space-y-3">
        <input type="hidden" name="groupId" value={group.id} />
        <div>
          <Label htmlFor="l-title">{t('lessonTitle')}</Label>
          <Input id="l-title" name="title" defaultValue={group.name} />
        </div>
        <Button type="submit" data-testid="start-live">
          {t('start')}
        </Button>
      </form>
    </Card>
  );
}
