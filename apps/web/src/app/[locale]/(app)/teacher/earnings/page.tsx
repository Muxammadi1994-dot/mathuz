import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { formatDate } from '@/lib/dates';
import { isPeriod, nextPeriod, periodOf, previousPeriod } from '@/lib/payroll';
import { teacherPayouts, teacherStatement } from '@/lib/services/staff';
import { Card, CardTitle } from '@/components/ui/card';
import { pageTitle } from '@/lib/page-title';
import { LessonTable, MonthNav } from '@/components/staff/lesson-table';

export const generateMetadata = pageTitle('nav.earnings');

/** The teacher's own view of the month: lessons counted, warnings to fix, pay and payments received. */
export default async function Earnings({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ period?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin']);
  const t = await getTranslations('earnings');
  const ts = await getTranslations('staffAdmin');
  const sp = await searchParams;
  const period = sp.period && isPeriod(sp.period) ? sp.period : periodOf(new Date());
  const [st, payouts] = await Promise.all([
    teacherStatement(user.id, period),
    teacherPayouts(user.id),
  ]);
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  const rate = [
    { label: ts('rateIndividual'), v: st.rate.individual },
    { label: ts('rateSmall'), v: st.rate.smallGroup },
    { label: ts('rateGroup'), v: st.rate.group },
    { label: ts('ratePerStudent'), v: st.rate.perStudent },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="max-w-3xl text-sm text-muted-foreground">{t('subtitle')}</p>
      <MonthNav
        period={period}
        base="/teacher/earnings"
        prev={previousPeriod(period)}
        next={nextPeriod(period)}
      />
      <div className="grid gap-3 sm:grid-cols-4">
        <Card className="space-y-1">
          <p className="text-xs text-muted-foreground">{ts('held')}</p>
          <p className="text-xl font-bold tabular-nums">{st.counts.held}</p>
        </Card>
        <Card className="space-y-1" data-testid="my-earned">
          <p className="text-xs text-muted-foreground">{ts('earned')}</p>
          <p className="text-xl font-bold tabular-nums">{money.format(st.earned)}</p>
        </Card>
        <Card className="space-y-1">
          <p className="text-xs text-muted-foreground">{ts('paid')}</p>
          <p className="text-xl font-bold tabular-nums">{money.format(st.paid)}</p>
        </Card>
        <Card className="space-y-1">
          <p className="text-xs text-muted-foreground">{ts('due')}</p>
          <p className="text-xl font-bold tabular-nums">{money.format(st.due)}</p>
        </Card>
      </div>
      {st.counts.unmarked > 0 && (
        <p role="status" className="rounded-lg bg-warning/10 p-3 text-sm text-warning">
          {ts('unmarkedN')}: {st.counts.unmarked}
        </p>
      )}
      <Card>
        <LessonTable rows={st.rows} locale={locale} />
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-2">
          <CardTitle className="text-base">{ts('rateTitle')}</CardTitle>
          <ul className="text-sm">
            {rate.map((r) => (
              <li key={r.label} className="flex justify-between gap-2 py-0.5">
                <span>{r.label}</span>
                <span className="tabular-nums">{money.format(r.v)}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="space-y-2">
          <CardTitle className="text-base">{ts('payouts')}</CardTitle>
          {payouts.length === 0 ? (
            <p className="text-sm text-muted-foreground">{ts('noPayouts')}</p>
          ) : (
            <ul className="divide-y divide-border text-sm">
              {payouts.map((p) => (
                <li key={p.id} className="flex flex-wrap justify-between gap-2 py-1.5">
                  <span>
                    {ts('payoutRow', {
                      period: p.period,
                      amount: money.format(p.amount),
                      lessons: p.lessons,
                    })}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(p.paidAt, locale, 'dateTime')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
