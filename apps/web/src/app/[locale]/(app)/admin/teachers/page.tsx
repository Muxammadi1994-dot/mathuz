import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/dates';
import { isPeriod, nextPeriod, periodOf, previousPeriod } from '@/lib/payroll';
import { teachersOverview } from '@/lib/services/staff';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, Td, Th } from '@/components/ui/table';
import { pageTitle } from '@/lib/page-title';
import { MonthNav } from '@/components/staff/lesson-table';

export const generateMetadata = pageTitle('nav.teachers');

/** Admin → Teachers: every teacher's month at a glance — lessons, attendance, homework, warnings and pay. */
export default async function AdminTeachers({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ period?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('staffAdmin');
  const sp = await searchParams;
  const period = sp.period && isPeriod(sp.period) ? sp.period : periodOf(new Date());
  const list = await teachersOverview(period);
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  const sum = (f: (x: (typeof list)[number]) => number) => list.reduce((n, x) => n + f(x), 0);
  const totals = [
    { label: t('totDue'), value: `${money.format(sum((x) => x.due))}`, id: 'tot-due' },
    { label: t('totEarned'), value: `${money.format(sum((x) => x.earned))}`, id: 'tot-earned' },
    { label: t('totHeld'), value: String(sum((x) => x.counts.held)), id: 'tot-held' },
    { label: t('totFlagged'), value: String(sum((x) => x.flagged)), id: 'tot-flagged' },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="max-w-3xl text-sm text-muted-foreground">{t('subtitle')}</p>
      <div className="flex flex-wrap items-center gap-3">
        <MonthNav
          period={period}
          base="/admin/teachers"
          prev={previousPeriod(period)}
          next={nextPeriod(period)}
        />
        <a
          href={`/api/admin/payroll?period=${period}&locale=${locale}`}
          className="text-sm text-primary underline-offset-2 hover:underline"
          data-testid="payroll-csv"
        >
          {t('csv')}
        </a>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {totals.map((x) => (
          <Card key={x.id} className="space-y-1" data-testid={x.id}>
            <p className="text-xs text-muted-foreground">{x.label}</p>
            <p className="text-xl font-bold tabular-nums">{x.value}</p>
          </Card>
        ))}
      </div>
      <Card className="overflow-x-auto">
        {list.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('none')}</p>
        ) : (
          <Table data-testid="teachers-table">
            <thead>
              <tr>
                <Th>{t('colName')}</Th>
                <Th>{t('colStatus')}</Th>
                <Th>{t('colGroups')}</Th>
                <Th>{t('colLessons')}</Th>
                <Th>{t('colPresent')}</Th>
                <Th>{t('colHomework')}</Th>
                <Th>{t('colAi')}</Th>
                <Th>{t('colFlags')}</Th>
                <Th>{t('colEarned')}</Th>
                <Th>{t('colDue')}</Th>
                <Th>{t('colLast')}</Th>
              </tr>
            </thead>
            <tbody>
              {list.map((x) => (
                <tr key={x.userId} data-testid="teacher-row">
                  <Td>
                    <Link
                      href={`/admin/teachers/${x.userId}?period=${period}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {x.name}
                    </Link>
                    <div className="text-xs text-muted-foreground">{x.login}</div>
                  </Td>
                  <Td>
                    <div className="flex flex-wrap gap-1">
                      <Badge tone={x.approved ? 'success' : 'danger'}>
                        {x.approved ? t('active') : t('inactive')}
                      </Badge>
                      {!x.hasRate && <Badge tone="warning">{t('noRate')}</Badge>}
                    </div>
                  </Td>
                  <Td className="tabular-nums">
                    {x.groups} / {x.students}
                  </Td>
                  <Td className="tabular-nums">
                    {x.counts.held} / {x.counts.unmarked} / {x.counts.cancelled}
                  </Td>
                  <Td className="tabular-nums">{x.studentLessons}</Td>
                  <Td className="tabular-nums">{x.homework}</Td>
                  <Td className="tabular-nums">{x.aiBatches}</Td>
                  <Td className="tabular-nums">
                    {x.flagged > 0 ? <Badge tone="warning">⚠ {x.flagged}</Badge> : '—'}
                  </Td>
                  <Td className="whitespace-nowrap tabular-nums">{money.format(x.earned)}</Td>
                  <Td className="whitespace-nowrap tabular-nums font-semibold">
                    {money.format(x.due)}
                  </Td>
                  <Td className="whitespace-nowrap text-xs">
                    {x.lastActive ? formatDate(x.lastActive, locale, 'dateTime') : t('never')}
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}
