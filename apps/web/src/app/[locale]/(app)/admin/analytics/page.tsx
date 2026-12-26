import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Link } from '@/i18n/navigation';
import { analytics, pct } from '@/lib/services/analytics';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { pageTitle } from '@/lib/page-title';
import { Table, Td, Th } from '@/components/ui/table';

const RANGES = [7, 30, 90] as const;

export const generateMetadata = pageTitle('nav.analytics');

/** Admin → Analytics: is the school growing? Sign-up funnel, daily active students, return, money, reach. */
export default async function AdminAnalytics({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ days?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('analytics');
  const tr = await getTranslations('roles');
  const want = (await searchParams).days;
  const days = RANGES.find((d) => String(d) === want) ?? 30;
  const a = await analytics(days);
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  const f = a.funnel;
  const steps = [
    { key: 'registered', n: f.registered },
    { key: 'onboarded', n: f.onboarded },
    { key: 'activated', n: f.activated },
    { key: 'engaged', n: f.engaged },
    { key: 'paid', n: f.paid },
  ] as const;
  const maxDaily = Math.max(1, ...a.daily.map((d) => d.users));
  const kpis = [
    { id: 'dau', label: t('dau'), value: String(a.active.dau) },
    { id: 'wau', label: t('wau'), value: String(a.active.wau) },
    { id: 'mau', label: t('mau'), value: String(a.active.mau) },
    {
      id: 'return',
      label: t('return'),
      value: a.retention.cohort ? `${pct(a.retention.returned, a.retention.cohort)}%` : '—',
      hint: t('returnHint', { n: a.retention.cohort }),
    },
    { id: 'revenue', label: t('revenue', { days }), value: money.format(a.revenue) },
    { id: 'paying', label: t('paying'), value: String(a.activePaid) },
    { id: 'pending', label: t('pending'), value: String(a.pending) },
  ];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-bold">{t('title')}</h1>
        <nav aria-label={t('range')} className="flex gap-1 text-sm">
          {RANGES.map((d) => (
            <Link
              key={d}
              href={`/admin/analytics?days=${d}`}
              aria-current={d === days ? 'page' : undefined}
              className={`rounded-full border px-3 py-1 ${d === days ? 'border-primary bg-accent text-primary' : 'border-border'}`}
            >
              {t('days', { n: d })}
            </Link>
          ))}
        </nav>
      </div>
      <p className="max-w-3xl text-sm text-muted-foreground">{t('intro')}</p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.id} className="space-y-1" data-testid={`kpi-${k.id}`}>
            <p className="text-xs text-muted-foreground">{k.label}</p>
            <p className="text-2xl font-bold tabular-nums">{k.value}</p>
            {k.hint && <p className="text-xs text-muted-foreground">{k.hint}</p>}
          </Card>
        ))}
      </div>

      <Card className="space-y-3" data-testid="funnel">
        <CardTitle className="text-base">{t('funnelTitle', { days })}</CardTitle>
        <ol className="space-y-2">
          {steps.map((s) => {
            const share = pct(s.n, f.registered);
            return (
              <li key={s.key} className="grid gap-1 sm:grid-cols-[14rem_1fr_6rem] sm:items-center">
                <span className="text-sm">
                  {t(`steps.${s.key}`)}
                  <span className="block text-xs text-muted-foreground">
                    {t(`stepHints.${s.key}`)}
                  </span>
                </span>
                <span className="h-5 rounded bg-muted" aria-hidden>
                  <span
                    className="block h-5 rounded bg-primary"
                    style={{ width: `${f.registered ? Math.max(share, s.n ? 1 : 0) : 0}%` }}
                  />
                </span>
                <span className="text-sm tabular-nums" data-testid={`funnel-${s.key}`}>
                  <b>{s.n}</b> <span className="text-muted-foreground">({share}%)</span>
                </span>
              </li>
            );
          })}
        </ol>
      </Card>

      <Card className="space-y-3">
        <CardTitle className="text-base">{t('dailyTitle', { n: a.daily.length })}</CardTitle>
        <div
          className="flex h-40 items-end gap-[2px] border-b border-border"
          role="img"
          aria-label={t('dailyTitle', { n: a.daily.length })}
        >
          {a.daily.map((d) => (
            <div
              key={d.date}
              className="group relative flex h-full flex-1 items-end"
              title={`${d.date}: ${d.users}`}
            >
              <div
                className="w-full rounded-t-[4px] bg-primary/80 group-hover:bg-primary"
                style={{ height: `${(d.users / maxDaily) * 100}%`, minHeight: d.users ? 2 : 0 }}
              />
              <span className="pointer-events-none absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-foreground px-1.5 py-0.5 text-[10px] text-background group-hover:block">
                {d.date.slice(5)}: {d.users}
              </span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{a.daily[0]?.date}</span>
          <span>{t('max', { n: maxDaily })}</span>
          <span>{a.daily[a.daily.length - 1]?.date}</span>
        </div>
        <details className="text-sm">
          <summary className="cursor-pointer text-primary">{t('asTable')}</summary>
          <Table className="mt-2">
            <thead>
              <tr>
                <Th>{t('date')}</Th>
                <Th>{t('students')}</Th>
              </tr>
            </thead>
            <tbody>
              {a.daily
                .slice()
                .reverse()
                .map((d) => (
                  <tr key={d.date}>
                    <Td>{d.date}</Td>
                    <Td className="tabular-nums">{d.users}</Td>
                  </tr>
                ))}
            </tbody>
          </Table>
        </details>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('signups', { days })}</CardTitle>
          <ul className="text-sm">
            {a.byRole.map((r) => (
              <li key={r.role} className="flex justify-between py-0.5">
                <span>{tr(r.role as never)}</span>
                <span className="tabular-nums">{r.count}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('usage', { days })}</CardTitle>
          <ul className="text-sm">
            {(['answers', 'lessons', 'mocks', 'homework'] as const).map((k) => (
              <li key={k} className="flex justify-between py-0.5">
                <span>{t(`usageItems.${k}`)}</span>
                <span className="tabular-nums">{money.format(a.usage[k])}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('telegram')}</CardTitle>
          <ul className="text-sm">
            {a.telegram.map((x) => (
              <li key={x.role} className="flex justify-between py-0.5">
                <span>{tr(x.role as never)}</span>
                <span className="tabular-nums">
                  {x.linked} / {x.total} ({pct(x.linked, x.total)}%)
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">{t('telegramHint')}</p>
        </Card>
      </div>

      <Card className="space-y-2 overflow-x-auto">
        <CardTitle className="text-base">{t('salesTitle', { days })}</CardTitle>
        {a.sales.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noSales')}</p>
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>{t('product')}</Th>
                <Th>{t('count')}</Th>
                <Th>{t('sum')}</Th>
              </tr>
            </thead>
            <tbody>
              {a.sales.map((s) => (
                <tr key={s.slug}>
                  <Td>{loc(s.title, locale)}</Td>
                  <Td className="tabular-nums">{s.count}</Td>
                  <Td className="tabular-nums">{money.format(s.sum)}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
        <p className="text-xs text-muted-foreground">{t('salesHint')}</p>
      </Card>
    </div>
  );
}
