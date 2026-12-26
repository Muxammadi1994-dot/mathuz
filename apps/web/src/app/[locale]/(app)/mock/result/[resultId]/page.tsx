import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { loadMock } from '@/lib/services/mock';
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
  const user = await requireUser(['student']);
  const { result, state } = await loadMock(user.id, resultId);
  // an old link to a programme exam: its results are on another page
  if (result.mockTestId.startsWith('exam-')) redirect(`/${locale}/exam/result/${resultId}`);
  if (state.module !== 'done') redirect(`/${locale}/mock/run/${resultId}`);
  const t = await getTranslations('mock');
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{result.mockTest.title}</h1>
      <Card className="text-center">
        <p className="text-sm text-muted-foreground">{t('score')}</p>
        <p className="text-5xl font-bold text-primary" data-testid="mock-score">
          {result.scaledScore}
        </p>
        <p className="mt-2 text-sm">{t('raw', { raw: result.rawScore ?? 0 })}</p>
        <p className="text-sm text-muted-foreground">
          {t('route', { route: t(state.route ?? 'easy') })}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{t('estimateNote')}</p>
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
      </Card>
      <Button asChild variant="outline">
        <Link href="/dashboard">← {t('history')}</Link>
      </Button>
    </div>
  );
}
