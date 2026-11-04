import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { startMockAction } from './actions';

export default async function MockList({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ limit?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations('mock');
  const [tests, results] = await Promise.all([
    // program exams (EGE, Milliy sertifikat …) have their own page; their rows are per attempt
    db.mockTest.findMany({
      where: { NOT: { id: { startsWith: 'exam-' } } },
      orderBy: { id: 'asc' },
    }),
    db.mockTestResult.findMany({
      where: { userId: user.id },
      orderBy: { startedAt: 'desc' },
      take: 10,
      include: { mockTest: true },
    }),
  ]);
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('desc')}</p>
      {(await searchParams).limit && <p className="text-warning">{t('limit')}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {tests.map((m) => {
          const open = results.find((r) => r.mockTestId === m.id && !r.finishedAt);
          return (
            <Card key={m.id} className="space-y-3">
              <CardTitle>{m.title}</CardTitle>
              <CardDescription>2 × 22 · 2 × 35 min</CardDescription>
              {open ? (
                <Button asChild>
                  <Link href={`/mock/run/${open.id}`}>{t('continue')}</Link>
                </Button>
              ) : (
                <form action={startMockAction.bind(null, m.id)}>
                  <Button type="submit" data-testid={`start-${m.id}`}>
                    {t('start')}
                  </Button>
                </form>
              )}
            </Card>
          );
        })}
      </div>
      {results.some((r) => r.finishedAt) && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">{t('history')}</h2>
          {results
            .filter((r) => r.finishedAt)
            .map((r) => (
              <Card key={r.id} className="flex items-center justify-between">
                <span>
                  {r.mockTest.title} · {formatDate(r.finishedAt!, locale)}
                </span>
                <Link href={`/mock/result/${r.id}`} className="font-semibold text-primary">
                  {r.scaledScore}
                </Link>
              </Card>
            ))}
        </section>
      )}
    </div>
  );
}
