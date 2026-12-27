import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { displayAnswer, toPublic } from '@/lib/services/practice';
import { studentAssignmentWhere } from '@/lib/services/review';
import { loc, locList } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { HomeworkRunner } from '@/components/homework/homework-runner';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';

export default async function HomeworkPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const a = await db.assignment.findFirst({
    where: { id, ...studentAssignmentWhere(user.id) },
  });
  if (!a) notFound();
  const t = await getTranslations('homework');
  const qs = await db.question.findMany({ where: { id: { in: a.questionIds } } });
  const order = new Map(a.questionIds.map((q, i) => [q, i]));
  qs.sort((x, y) => order.get(x.id)! - order.get(y.id)!);
  const sub = await db.assignmentSubmission.findUnique({
    where: { assignmentId_userId: { assignmentId: a.id, userId: user.id } },
  });
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{a.title}</h1>
      {!sub && a.lessonHref && a.kind === 'group' && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm">
          <span className="flex-1">{t('watchFirst')}</span>
          <Button asChild size="sm" data-testid="hw-lesson">
            <Link href={a.lessonHref}>{t('openLesson')}</Link>
          </Button>
        </div>
      )}
      {!sub ? (
        <HomeworkRunner assignmentId={a.id} questions={qs.map((q) => toPublic(q, locale))} />
      ) : (
        <>
          <p className="text-xl font-semibold" data-testid="hw-score">
            {t('score', { score: Math.round(sub.score * 100) })}
          </p>
          {sub.score < 1 && <p className="text-sm text-muted-foreground">{t('missedNote')}</p>}
          {a.lessonHref && (
            <Button asChild size="sm" variant="outline">
              <Link href={a.lessonHref}>{t('backToLesson')}</Link>
            </Button>
          )}
          {qs.map((q, i) => {
            const r = (sub.answers as Record<string, { response: string; correct: boolean }>)[q.id];
            return (
              <Card key={q.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{i + 1}.</span>
                  <Badge tone={r?.correct ? 'success' : 'danger'}>
                    {r?.correct ? t('correct') : t('wrong')}
                  </Badge>
                </div>
                <QuestionStem text={loc(q.stem, locale)} figure={q.figure} locale={locale} />
                <p className="text-sm">{t('yourAnswer', { a: r?.response || '—' })}</p>
                {!r?.correct && (
                  <div className="text-sm text-muted-foreground">
                    <p className="text-foreground">
                      {t('rightAnswer')}: <MathText text={displayAnswer(q, locale)} />
                    </p>
                    <ol className="list-decimal pl-5">
                      {locList(q.solutionSteps, locale).map((s, k) => (
                        <MathText key={k} as="li" text={s} />
                      ))}
                    </ol>
                  </div>
                )}
              </Card>
            );
          })}
        </>
      )}
    </div>
  );
}
