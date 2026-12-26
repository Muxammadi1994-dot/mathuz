import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { usageReport } from '@/lib/services/usage-report';
import { Card, CardTitle } from '@/components/ui/card';
import { Table, Td, Th } from '@/components/ui/table';
import { pageTitle } from '@/lib/page-title';
import { BudgetCard } from '@/components/admin/budget-card';

const PERIODS = { '1': 'today', '7': 'days7', '30': 'days30' } as const;

export const generateMetadata = pageTitle('nav.usage');

export default async function UsagePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ days?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('admin');
  const days = (await searchParams).days ?? '7';
  const r = await usageReport(Number(days) || 7);
  const usd = (n: number | null | undefined) => `$${(n ?? 0).toFixed(4)}`;
  const num = (n: number | null | undefined) => (n ?? 0).toLocaleString('en-US');
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('usageTitle')}</h1>
      <BudgetCard />
      <nav className="flex gap-2" aria-label={t('period')}>
        {Object.entries(PERIODS).map(([d, k]) => (
          <Link
            key={d}
            href={{ pathname: '/admin/usage', query: { days: d } }}
            className={`rounded-full border px-3 py-1 text-sm ${d === days ? 'border-primary bg-accent text-primary' : 'border-border'}`}
          >
            {t(k)}
          </Link>
        ))}
      </nav>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          [t('requests'), num(r.total._count._all)],
          [t('cost'), usd(r.total._sum.costUsd)],
          [t('outputTokens'), num(r.total._sum.outputTokens)],
          [t('cachedLessons'), num(r.cachedLessons)],
        ].map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-semibold tabular-nums" data-testid="usage-stat">
              {value}
            </p>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{t('mockNote')}</p>
      {(
        [
          ['byFeature', 'feature', r.byFeature.map((x) => ({ key: x.feature, ...x }))],
          ['byModel', 'model', r.byModel.map((x) => ({ key: x.model, ...x }))],
          ['topUsers', 'user', r.byUser.map((x) => ({ key: x.name, ...x }))],
        ] as const
      ).map(([title, col, rows]) => (
        <Card key={title} className="space-y-2">
          <CardTitle className="text-base">{t(title)}</CardTitle>
          <Table>
            <thead>
              <tr>
                <Th>{t(col)}</Th>
                <Th>{t('requests')}</Th>
                <Th>{t('inputTokens')}</Th>
                <Th>{t('outputTokens')}</Th>
                <Th>{t('cacheRead')}</Th>
                <Th>{t('cost')}</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.key}>
                  <Td className="font-mono text-xs">{x.key}</Td>
                  <Td>{num(x._count._all)}</Td>
                  <Td>{num(x._sum.inputTokens)}</Td>
                  <Td>{num(x._sum.outputTokens)}</Td>
                  <Td>{num(x._sum.cacheReadTokens)}</Td>
                  <Td>{usd(x._sum.costUsd)}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      ))}
    </div>
  );
}
