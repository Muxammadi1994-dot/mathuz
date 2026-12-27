import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loadExam } from '@/lib/services/exam';
import { loc, locList, taskLabel } from '@/lib/utils';
import { displayAnswer } from '@/lib/services/practice';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function ExamResult({
  params,
}: {
  params: Promise<{ locale: string; resultId: string }>;
}) {
  const { locale, resultId } = await params;
  setRequestLocale(locale);
  const user = await requireLearner();
  const { state, track, format } = await loadExam(user.id, resultId);
  if (!state.done) redirect(`/${locale}/exam/run/${resultId}`);
  const t = await getTranslations('exam');
  const li = ['uz', 'ru', 'en'].indexOf(locale);
  const tasks = state.tasks ?? [];
  const answered = (qid: string) => !!(state.responses[qid] ?? '').trim();
  const status = (x: (typeof tasks)[number]) =>
    x.correct ? 'correct' : answered(x.questionId) ? 'wrong' : 'empty';
  // what to review first: the concepts with the most lost tasks (not a long list of everything)
  const lost = new Map<string, number>();
  for (const x of tasks) if (!x.correct) lost.set(x.skillId, (lost.get(x.skillId) ?? 0) + 1);
  const top = [...lost.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const [skills, questions] = await Promise.all([
    db.skill.findMany({
      where: { id: { in: top.map(([id]) => id) } },
      select: { id: true, title: true },
    }),
    db.question.findMany({ where: { id: { in: tasks.map((x) => x.questionId) } } }),
  ]);
  const qById = new Map(questions.map((q) => [q.id, q]));
  const skillOrder = new Map(top.map(([id], i) => [id, i]));
  skills.sort((a, b) => (skillOrder.get(a.id) ?? 0) - (skillOrder.get(b.id) ?? 0));
  const TONE = { correct: 'success', wrong: 'danger', empty: 'muted' } as const;
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{loc(track.title, locale)}</h1>
      <Card className="text-center">
        <p className="text-sm text-muted-foreground">{state.result?.label}</p>
        <p className="text-5xl font-bold text-primary" data-testid="exam-score">
          {state.result?.value}
        </p>
        <p className="mt-2 text-sm">{t('raw', { raw: state.raw ?? 0, max: state.max ?? 0 })}</p>
        <p className="mt-2 text-xs text-muted-foreground">{format.note[li] ?? format.note[0]}</p>
      </Card>
      <Card className="space-y-2">
        <CardTitle className="text-base">{t('byTask')}</CardTitle>
        <div className="flex flex-wrap gap-1" data-testid="exam-tasks">
          {tasks.map((x) => (
            <a key={x.no} href={`#task-${x.no}`}>
              <Badge tone={TONE[status(x)]} title={t(`status.${status(x)}`)}>
                {taskLabel(x.no)}
              </Badge>
            </a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {t('legend', {
            correct: tasks.filter((x) => status(x) === 'correct').length,
            wrong: tasks.filter((x) => status(x) === 'wrong').length,
            empty: tasks.filter((x) => status(x) === 'empty').length,
          })}
        </p>
      </Card>
      <Card className="space-y-2" data-testid="exam-review">
        <CardTitle className="text-base">{t('review')}</CardTitle>
        <p className="text-xs text-muted-foreground">{t('reviewHint')}</p>
        {tasks
          .filter((x) => !x.correct)
          .map((x) => {
            const q = qById.get(x.questionId);
            if (!q) return null;
            const st = status(x);
            const mine = state.responses[x.questionId] ?? '';
            return (
              <details
                key={x.no}
                id={`task-${x.no}`}
                className="rounded-lg border border-border p-2 text-sm"
                data-testid="exam-review-task"
              >
                <summary className="flex cursor-pointer items-center gap-2">
                  <Badge tone={TONE[st]}>{taskLabel(x.no)}</Badge>
                  <span className="text-muted-foreground">{t(`status.${st}`)}</span>
                </summary>
                <div className="mt-2 space-y-1">
                  <QuestionStem text={loc(q.stem, locale)} figure={q.figure} locale={locale} />
                  {st === 'wrong' && (
                    <p>
                      {t('yourAnswer')}:{' '}
                      <MathText
                        text={
                          q.type === 'multiple_choice'
                            ? `${mine}) ${loc(
                                (q.choices as { id: string; text: unknown }[] | null)?.find(
                                  (c) => c.id === mine,
                                )?.text ?? '',
                                locale,
                              )}`
                            : mine
                        }
                      />
                    </p>
                  )}
                  <p className="text-success">
                    {t('rightAnswer')}: <MathText text={displayAnswer(q, locale)} />
                  </p>
                  <ol className="list-decimal pl-5 text-muted-foreground">
                    {locList(q.solutionSteps, locale).map((step, i) => (
                      <MathText key={i} as="li" text={step} />
                    ))}
                  </ol>
                  <Link
                    href={`/practice/${q.skillId}`}
                    className="text-primary underline underline-offset-2"
                  >
                    {t('practiceThis')}
                  </Link>
                </div>
              </details>
            );
          })}
      </Card>
      {skills.length > 0 && (
        <Card className="space-y-1">
          <CardTitle className="text-base">{t('weak')}</CardTitle>
          {skills.map((s) => (
            <Link
              key={s.id}
              href={`/practice/${s.id}`}
              className="block text-sm text-primary underline underline-offset-2"
            >
              {loc(s.title, locale)}
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
