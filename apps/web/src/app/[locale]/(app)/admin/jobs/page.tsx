import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, Td, Th } from '@/components/ui/table';
import { pageTitle } from '@/lib/page-title';
import { processNowAction, retryJobAction } from './actions';

const TONE = { queued: 'muted', running: 'warning', done: 'success', failed: 'danger' } as const;

export const generateMetadata = pageTitle('nav.jobs');

export default async function Jobs({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ queued?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('jobs');
  const [jobs, counts] = await Promise.all([
    db.job.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
    db.job.groupBy({ by: ['status'], _count: { _all: true } }),
  ]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{t('title')}</h1>
        {counts.map((c) => (
          <Badge
            key={c.status}
            tone={TONE[c.status as keyof typeof TONE] ?? 'muted'}
            data-testid={`jobs-${c.status}`}
          >
            {t(`statuses.${c.status as 'done'}`)}: {c._count._all}
          </Badge>
        ))}
        <form action={processNowAction}>
          <Button size="sm" type="submit" data-testid="process-now">
            {t('processNow')}
          </Button>
        </form>
      </div>
      {(await searchParams).queued && (
        <p className="text-success" role="status">
          {t('queuedMsg')}
        </p>
      )}
      <p className="text-xs text-muted-foreground">{t('workerHint')}</p>
      <Card>
        {jobs.length === 0 ? (
          <p className="text-muted-foreground">{t('empty')}</p>
        ) : (
          <Table data-testid="jobs-table">
            <thead>
              <tr>
                <Th>{t('type')}</Th>
                <Th>{t('status')}</Th>
                <Th>{t('created')}</Th>
                <Th>{t('result')}</Th>
                <Th />
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id}>
                  <Td className="font-mono text-xs">{j.type}</Td>
                  <Td>
                    <Badge tone={TONE[j.status as keyof typeof TONE] ?? 'muted'}>
                      {t(`statuses.${j.status as 'done'}`)}
                    </Badge>
                  </Td>
                  <Td className="text-xs">{formatDate(j.createdAt, locale, 'dateTime')}</Td>
                  <Td
                    className="max-w-md truncate font-mono text-xs"
                    title={j.error ?? JSON.stringify(j.result)}
                  >
                    {j.error ?? JSON.stringify(j.result ?? j.payload)}
                  </Td>
                  <Td>
                    {j.status === 'failed' && (
                      <form action={retryJobAction.bind(null, j.id)}>
                        <Button size="sm" variant="ghost" type="submit">
                          {t('retry')}
                        </Button>
                      </form>
                    )}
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
