import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { diagnosticResult } from '@/lib/services/diagnostic';
import { toPublic } from '@/lib/services/practice';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DiagnosticRunner } from '@/components/diagnostic/diagnostic-runner';

export default async function DiagnosticSession({
  params,
}: {
  params: Promise<{ locale: string; sessionId: string }>;
}) {
  const { locale, sessionId } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const s = await db.diagnosticSession.findFirst({ where: { id: sessionId, userId: user.id } });
  if (!s) notFound();
  const t = await getTranslations('diagnostic');

  if (s.completedAt) {
    const r = await diagnosticResult(user.id, s.id);
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">{t('resultTitle')}</h1>
        <Card>
          <p className="text-3xl font-semibold" data-testid="diag-score">
            {t('score', { correct: r.correct, total: s.questionIds.length })}
          </p>
        </Card>
        <Card className="space-y-2">
          {r.skills.map((x) => (
            <div key={x.skillId} className="flex items-center justify-between gap-2 text-sm">
              <span>{loc(x.title, locale)}</span>
              <Badge tone={x.correct === x.total ? 'success' : 'warning'}>
                {x.correct === x.total ? t('strong') : t('weak')}
              </Badge>
            </div>
          ))}
        </Card>
        <Button asChild data-testid="diag-to-plan">
          <Link href="/dashboard">{t('toPlan')}</Link>
        </Button>
      </div>
    );
  }

  const questions = await db.question.findMany({ where: { id: { in: s.questionIds } } });
  const order = new Map(s.questionIds.map((id, i) => [id, i]));
  questions.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
  const answered = new Set(
    (
      await db.attempt.findMany({
        where: { userId: user.id, context: 'diagnostic', contextId: s.id },
        select: { questionId: true },
      })
    ).map((a) => a.questionId),
  );
  const startIndex = Math.max(
    0,
    Math.min(
      questions.length - 1,
      questions.findIndex((q) => !answered.has(q.id)),
    ),
  );
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <CardTitle as="h1">{t('title')}</CardTitle>
      <DiagnosticRunner
        sessionId={s.id}
        questions={questions.map((q) => toPublic(q, locale))}
        startIndex={startIndex}
      />
    </div>
  );
}
