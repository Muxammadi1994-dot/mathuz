import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/dates';
import { isPeriod, nextPeriod, periodOf, previousPeriod } from '@/lib/payroll';
import {
  STAFF_ROLES,
  staffActivity,
  teacherGroups,
  teacherPayouts,
  teacherStatement,
} from '@/lib/services/staff';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, Td, Th } from '@/components/ui/table';
import { LessonTable, MonthNav } from '@/components/staff/lesson-table';
import { payTeacherAction, setRateAction, setStaffActiveAction } from '../actions';

/** One teacher: account, rate, the month's lessons and pay, payments, groups and everything they did. */
export default async function AdminTeacher({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ period?: string; error?: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('staffAdmin');
  const tr = await getTranslations('roles');
  const sp = await searchParams;
  const period = sp.period && isPeriod(sp.period) ? sp.period : periodOf(new Date());
  const profile = await db.profile.findUnique({
    where: { userId: id },
    include: { user: { select: { email: true, username: true, createdAt: true } } },
  });
  if (!profile || !(STAFF_ROLES as readonly string[]).includes(profile.role)) notFound();
  const [st, payouts, groups, events] = await Promise.all([
    teacherStatement(id, period),
    teacherPayouts(id),
    teacherGroups(id),
    staffActivity(id),
  ]);
  const hasRate = !!(await db.teacherRate.findUnique({ where: { teacherId: id } }));
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  const rateFields = [
    { name: 'individual', label: t('rateIndividual'), value: st.rate.individual },
    { name: 'smallGroup', label: t('rateSmall'), value: st.rate.smallGroup },
    { name: 'group', label: t('rateGroup'), value: st.rate.group },
    { name: 'perStudent', label: t('ratePerStudent'), value: st.rate.perStudent },
  ];
  const counts = [
    { label: t('held'), n: st.counts.held },
    { label: t('unmarkedN'), n: st.counts.unmarked },
    { label: t('noShowN'), n: st.counts.no_show },
    { label: t('cancelledN'), n: st.counts.cancelled },
    { label: t('upcomingN'), n: st.counts.upcoming },
  ];
  const describe = (meta: unknown) => {
    if (!meta || typeof meta !== 'object') return '';
    const m = meta as Record<string, unknown>;
    if (typeof m.amount === 'number') return `${m.period ?? ''} · ${money.format(m.amount)}`;
    if (typeof m.title === 'string') return `${m.title} · ${m.questions ?? ''} (${m.source ?? ''})`;
    if (typeof m.startsAt === 'string')
      return `${formatDate(m.startsAt, locale, 'weekdayTime')} · ${m.minutes ?? ''}′`;
    if (typeof m.present === 'number') return `${m.present} / ${m.total ?? ''}`;
    if (typeof m.minutes === 'number') return t('minutes', { n: m.minutes });
    if (typeof m.name === 'string') return m.name;
    if (typeof m.individual === 'number')
      return [m.individual, m.smallGroup, m.group, m.perStudent]
        .map((v) => money.format(Number(v)))
        .join(' / ');
    return '';
  };
  return (
    <div className="space-y-5">
      <Link href={`/admin/teachers?period=${period}`} className="text-sm text-primary">
        {t('back')}
      </Link>
      <div className="flex flex-wrap items-start gap-3">
        <div className="mr-auto space-y-1">
          <h1 className="text-2xl font-bold">{profile.displayName}</h1>
          <p className="text-sm text-muted-foreground">
            {tr(profile.role)} · {t('login')}: {profile.user.email ?? profile.user.username} ·{' '}
            {t('registered', { date: formatDate(profile.user.createdAt, locale) })}
          </p>
        </div>
        <Badge tone={profile.approved ? 'success' : 'danger'} data-testid="teacher-status">
          {profile.approved ? t('active') : t('inactive')}
        </Badge>
        <form action={setStaffActiveAction.bind(null, id, !profile.approved)}>
          <Button
            type="submit"
            size="sm"
            variant={profile.approved ? 'outline' : 'default'}
            title={t('suspendHint')}
            data-testid="toggle-active"
          >
            {profile.approved ? t('suspend') : t('activate')}
          </Button>
        </form>
      </div>

      <Card className="space-y-3">
        <CardTitle className="text-base">{t('rateTitle')}</CardTitle>
        <p className="text-xs text-muted-foreground">{t('rateHint')}</p>
        {!hasRate && <p className="text-sm text-warning">{t('rateMissing')}</p>}
        <form
          action={setRateAction.bind(null, id)}
          className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-5"
          data-testid="rate-form"
        >
          <input type="hidden" name="period" value={period} />
          {rateFields.map((f) => (
            <label key={f.name} className="space-y-1 text-sm">
              <span>{f.label}</span>
              <Input
                type="number"
                name={f.name}
                min={0}
                step={1000}
                defaultValue={f.value}
                required
              />
            </label>
          ))}
          <Button type="submit" data-testid="rate-save">
            {t('save')}
          </Button>
        </form>
      </Card>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="mr-auto text-lg font-semibold">{t('statement')}</h2>
          <MonthNav
            period={period}
            base={`/admin/teachers/${id}`}
            prev={previousPeriod(period)}
            next={nextPeriod(period)}
          />
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          {counts.map((c) => (
            <span key={c.label} className="rounded-full border border-border px-3 py-1">
              {c.label}: <b className="tabular-nums">{c.n}</b>
            </span>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="space-y-1">
            <p className="text-xs text-muted-foreground">{t('earned')}</p>
            <p className="text-xl font-bold tabular-nums">{money.format(st.earned)}</p>
          </Card>
          <Card className="space-y-1">
            <p className="text-xs text-muted-foreground">{t('paid')}</p>
            <p className="text-xl font-bold tabular-nums">{money.format(st.paid)}</p>
          </Card>
          <Card className="space-y-1" data-testid="due">
            <p className="text-xs text-muted-foreground">{t('due')}</p>
            <p className="text-xl font-bold tabular-nums">{money.format(st.due)}</p>
          </Card>
        </div>
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('payTitle')}</CardTitle>
          {sp.error === 'nothing_due' && (
            <p role="alert" className="text-sm text-danger">
              {t('nothingDue')}
            </p>
          )}
          {st.due > 0 ? (
            <form
              action={payTeacherAction.bind(null, id, period)}
              className="flex flex-wrap items-center gap-2"
            >
              <Input
                name="note"
                maxLength={200}
                placeholder={t('payNote')}
                aria-label={t('payNote')}
                className="max-w-sm"
              />
              <Button type="submit" data-testid="pay">
                {t('pay', { amount: money.format(st.due) })}
              </Button>
            </form>
          ) : (
            <p className="text-sm text-muted-foreground">{t('nothingDue')}</p>
          )}
          <p className="text-xs text-muted-foreground">{t('payHint')}</p>
        </Card>
        <Card>
          <LessonTable rows={st.rows} locale={locale} />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('payouts')}</CardTitle>
          {payouts.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noPayouts')}</p>
          ) : (
            <ul className="divide-y divide-border text-sm" data-testid="payouts">
              {payouts.map((p) => (
                <li key={p.id} className="flex flex-wrap justify-between gap-2 py-1.5">
                  <span>
                    {t('payoutRow', {
                      period: p.period,
                      amount: money.format(p.amount),
                      lessons: p.lessons,
                    })}
                    {p.note && <span className="text-muted-foreground"> · {p.note}</span>}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(p.paidAt, locale, 'dateTime')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="space-y-2 overflow-x-auto">
          <CardTitle className="text-base">{t('groups')}</CardTitle>
          {groups.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noGroups')}</p>
          ) : (
            <Table>
              <thead>
                <tr>
                  <Th>{t('colWhat')}</Th>
                  <Th>{t('colStudentsN')}</Th>
                  <Th>{t('colNoPlan')}</Th>
                  <Th>{t('colHw')}</Th>
                  <Th>{t('colAvg')}</Th>
                  <Th />
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <tr key={g.id}>
                    <Td>{g.name}</Td>
                    <Td className="tabular-nums">{g.students}</Td>
                    <Td className="tabular-nums">
                      {g.noPlan > 0 ? <Badge tone="warning">{g.noPlan}</Badge> : '0'}
                    </Td>
                    <Td className="tabular-nums">{g.homework}</Td>
                    <Td className="tabular-nums">
                      {g.avgScore === null ? '—' : `${Math.round(g.avgScore * 100)}%`}
                    </Td>
                    <Td>
                      <Link
                        href={`/teacher/groups/${g.id}`}
                        className="text-primary hover:underline"
                      >
                        {t('open')}
                      </Link>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('activity')}</CardTitle>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noActivity')}</p>
        ) : (
          <ul className="divide-y divide-border text-sm" data-testid="activity">
            {events.map((e) => (
              <li key={e.id} className="flex flex-wrap gap-x-3 gap-y-0.5 py-1.5">
                <span className="w-40 shrink-0 text-xs text-muted-foreground">
                  {formatDate(e.createdAt, locale, 'dateTime')}
                </span>
                <span className="font-medium">
                  {t.has(`actions.${e.action.replace('.', '_')}`)
                    ? t(`actions.${e.action.replace('.', '_')}` as never)
                    : e.action}
                </span>
                {e.actorId !== id && <Badge tone="muted">{t('byAdmin')}</Badge>}
                <span className="text-muted-foreground">{describe(e.meta)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
