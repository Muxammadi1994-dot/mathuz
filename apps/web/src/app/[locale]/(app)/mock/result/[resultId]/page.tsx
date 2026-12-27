import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { distanceTo, estimateSatRange, SAT_SECONDS_PER_QUESTION } from '@/lib/sat-score';
import { loadMock, mockReview } from '@/lib/services/mock';
import { MockReview } from '@/components/sat/mock-review';
import { Card, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

export default async function MockResult({
  params,
}: {
  params: Promise<{ locale: string; resultId: string }>;
}) {
  const { locale, resultId } = await params;
  setRequestLocale(locale);
  const user = await requireLearner();
  const { result, state, sections } = await loadMock(user.id, resultId);
  // an old link to a programme exam: its results are on another page
  if (result.mockTestId.startsWith('exam-')) redirect(`/${locale}/exam/result/${resultId}`);
  if (state.module !== 'done') redirect(`/${locale}/mock/run/${resultId}`);
  const [t, ts, goal, items] = await Promise.all([
    getTranslations('mock'),
    getTranslations('sat'),
    db.satGoal.findUnique({ where: { userId: user.id } }),
    mockReview(state, sections, locale),
  ]);
  const target = goal?.target ?? 750;
  const route = state.route ?? 'easy';
  const range = estimateSatRange(state.m1Correct ?? 0, state.m2Correct ?? 0, route);
  const dist = distanceTo(target, result.rawScore ?? 0);
  const timed = items.filter((x) => x.ms > 0);
  const avg = timed.length ? timed.reduce((a, x) => a + x.ms, 0) / timed.length / 1000 : 0;
  const slow = [...timed].sort((a, b) => b.ms - a.ms).slice(0, 3);
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{result.mockTest.title}</h1>
      <Card className="text-center">
        <p className="text-sm text-muted-foreground">{t('score')}</p>
        <p className="text-5xl font-bold text-primary" data-testid="mock-score">
          {result.scaledScore}
        </p>
        <p className="mt-1 text-sm" data-testid="mock-range">
          {ts('now.range', { low: range.low, high: range.high })}
        </p>
        <p className="mt-2 text-sm">{t('raw', { raw: result.rawScore ?? 0 })}</p>
        <p className="text-sm text-muted-foreground">{t('route', { route: t(route) })}</p>
        <p className="mt-2 text-xs text-muted-foreground">{t('estimateNote')}</p>
      </Card>
      <Card className="space-y-2" data-testid="mock-distance">
        <CardTitle className="text-base">{ts('rev.distance', { target })}</CardTitle>
        <Progress value={Math.min(1, (result.rawScore ?? 0) / dist.need)} />
        <p className="text-sm">
          {dist.missing > 0
            ? ts('now.missing', { target, n: dist.missing })
            : ts('now.reached', { target })}
        </p>
        {route === 'easy' && <p className="text-sm">{ts('now.easyRoute', { target })}</p>}
        <p className="text-sm text-muted-foreground">
          {ts('goal.errors', { target, need: dist.need, errors: dist.errorsAllowed })}
        </p>
      </Card>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('breakdown')}</CardTitle>
        {Object.entries(state.breakdown ?? {}).map(([d, b]) => (
          <div key={d} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>{t(`domains.${d}` as 'domains.sat-alg')}</span>
              <span className="tabular-nums">
                {b.correct}/{b.total}
              </span>
            </div>
            <Progress value={b.total ? b.correct / b.total : 0} />
          </div>
        ))}
        {avg > 0 && (
          <div className="space-y-1 border-t border-border pt-3 text-sm" data-testid="mock-time">
            <p>{ts('rev.avgTime', { s: Math.round(avg), norm: SAT_SECONDS_PER_QUESTION })}</p>
            <p className="font-medium">{ts('rev.slow')}</p>
            <ul className="space-y-1">
              {slow.map((x) => (
                <li key={x.id} className="flex justify-between gap-3">
                  <span>
                    {ts('rev.item', { m: x.module, n: x.no })} · {x.skill}
                  </span>
                  <span className="whitespace-nowrap tabular-nums">
                    {ts('rev.sec', { s: Math.round(x.ms / 1000) })}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
      {items.length > 0 && <MockReview resultId={resultId} items={items} />}
      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link href="/sat">{t('satPage')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/mock?all=1">{t('allMocks')}</Link>
        </Button>
      </div>
    </div>
  );
}
