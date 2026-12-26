import { getTranslations, setRequestLocale } from 'next-intl/server';
import { programOptions } from '@/lib/services/curriculum';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { DEFAULT_TRACK } from '@/lib/utils';
import { teacherGroupFilter } from '@/lib/services/groups';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';
import { createGroupAction, createOrgAction } from './actions';
import { pageTitle } from '@/lib/page-title';
import { LocalTime } from '@/components/ui/local-time';

export const generateMetadata = pageTitle('nav.groups');

export default async function TeacherHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin']);
  const t = await getTranslations();
  const startOfDay = new Date(new Date().setHours(0, 0, 0, 0) - 6 * 3_600_000);
  const today = await db.teacherSlot.findMany({
    where: {
      teacherId: user.id,
      status: 'open',
      startsAt: { gte: startOfDay, lt: new Date(startOfDay.getTime() + 36 * 3_600_000) },
    },
    include: {
      group: { select: { name: true } },
      _count: { select: { bookings: { where: { status: { not: 'cancelled' } } } } },
    },
    orderBy: { startsAt: 'asc' },
  });
  const groups = await db.group.findMany({
    where: await teacherGroupFilter(user.id, user.role),
    include: { _count: { select: { members: true } }, org: true },
    orderBy: { createdAt: 'desc' },
  });
  const programs = await programOptions(locale);
  const orgs = await db.organization.findMany({
    where: { members: { some: { userId: user.id } } },
  });
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('teacher.title')}</h1>
      <Card className="space-y-2" data-testid="today-lessons">
        <div className="flex items-center gap-2">
          <CardTitle className="mr-auto text-base">{t('teacher.today')}</CardTitle>
          <Link
            href="/teacher/schedule"
            className="text-sm text-primary underline underline-offset-2"
          >
            {t('teacher.allSchedule')}
          </Link>
        </div>
        {today.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('teacher.noToday')}</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {today.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center gap-2">
                <span className="font-medium tabular-nums">
                  <LocalTime iso={s.startsAt.toISOString()} locale={locale} />
                </span>
                <span className="flex-1">
                  {s.topic ?? s.group?.name ?? t(`plans.modes.${s.mode}` as never)}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t('teacher.students', { n: s._count.bookings })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <div className="grid gap-3 sm:grid-cols-2">
        {groups.map((g) => (
          <Link key={g.id} href={`/teacher/groups/${g.id}`} data-testid="group-card">
            <Card className="hover:bg-muted">
              <p className="font-semibold">{g.name}</p>
              <p className="text-sm text-muted-foreground">
                {programs.find((p) => p.slug === g.trackSlug)?.label ?? g.trackSlug} ·{' '}
                {t('teacher.members', { count: g._count.members - 1 })}
                {g.org ? ` · ${g.org.name}` : ''}
              </p>
            </Card>
          </Link>
        ))}
      </div>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('teacher.create')}</CardTitle>
        <form action={createGroupAction} className="grid gap-3 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <Label htmlFor="g-name">{t('teacher.name')}</Label>
            <Input id="g-name" name="name" required />
          </div>
          <div>
            <Label htmlFor="g-track">{t('teacher.track')}</Label>
            <Select id="g-track" name="trackSlug" defaultValue={DEFAULT_TRACK}>
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.label}
                </option>
              ))}
            </Select>
          </div>
          {orgs.length > 0 && (
            <div>
              <Label htmlFor="g-org">{t('teacher.org')}</Label>
              <Select id="g-org" name="orgId" defaultValue="">
                <option value="">—</option>
                {orgs.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </Select>
            </div>
          )}
          <div className="flex items-end">
            <Button type="submit" data-testid="create-group">
              {t('teacher.create')}
            </Button>
          </div>
        </form>
      </Card>
      {user.role === 'center_admin' && (
        <Card className="space-y-3">
          <CardTitle className="text-base">{t('teacher.createOrg')}</CardTitle>
          <form action={createOrgAction} className="flex gap-2">
            <Input
              name="name"
              aria-label={t('teacher.orgName')}
              placeholder={t('teacher.orgName')}
              required
            />
            <Button type="submit">{t('teacher.createOrg')}</Button>
          </form>
        </Card>
      )}
    </div>
  );
}
