import { getTranslations, setRequestLocale } from 'next-intl/server';
import { programOptions } from '@/lib/services/curriculum';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { teacherGroupFilter } from '@/lib/services/groups';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';
import { createGroupAction, createOrgAction } from './actions';

export default async function TeacherHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin']);
  const t = await getTranslations();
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
            <Select id="g-track" name="trackSlug" defaultValue="sat">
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
