import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link, redirect } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { pageTitle } from '@/lib/page-title';
import { startMockAction } from './actions';

export const generateMetadata = pageTitle('nav.mock');

export default async function MockList({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ limit?: string; all?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations('mock');
  const tr = await getTranslations('diagnostic');
  const sp = await searchParams;
  // a student of an exam program (Milliy sertifikat, abituriyent, EGE…) gets that program's own mock exam
  if (!sp.all && user.trackSlug && user.trackSlug !== 'sat') {
    const track = await db.track.findUnique({
      where: { slug: user.trackSlug },
      select: { examFormat: true },
    });
    if (track?.examFormat) redirect({ href: `/exam/${user.trackSlug}`, locale });
  }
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
      {sp.limit && <p className="text-warning">{t('limit')}</p>}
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
                <Link
                  href={`/${r.mockTestId.startsWith('exam-') ? 'exam' : 'mock'}/result/${r.id}`}
                  className="font-semibold text-primary"
                >
                  {/* exams without a point scale have only the primary score */}
                  {r.scaledScore ?? `${tr('resultTitle')}: ${r.rawScore ?? 0}`}
                </Link>
              </Card>
            ))}
        </section>
      )}
    </div>
  );
}
