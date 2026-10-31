import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loadExam } from '@/lib/services/exam';
import { toPublic } from '@/lib/services/practice';
import { loc } from '@/lib/utils';
import { MockRunner } from '@/components/mock/mock-runner';
import { saveExamAnswerAction, submitExamAction } from '../../actions';

export default async function ExamRun({
  params,
}: {
  params: Promise<{ locale: string; resultId: string }>;
}) {
  const { locale, resultId } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const { state, sections, deadline, track } = await loadExam(user.id, resultId);
  if (state.done) redirect(`/${locale}/exam/result/${resultId}`);
  const t = await getTranslations('exam');
  const tasks = sections.flatMap((s) => s.tasks);
  if (tasks.length === 0)
    return <p className="py-10 text-center text-muted-foreground">{t('noQuestions')}</p>;
  const qs = new Map(
    (await db.question.findMany({ where: { id: { in: tasks.map((x) => x.questionId) } } })).map(
      (q) => [q.id, q],
    ),
  );
  return (
    <div className="mx-auto max-w-3xl">
      <MockRunner
        resultId={resultId}
        moduleNo={2}
        heading={loc(track.title, locale)}
        questions={tasks.map((x) => toPublic(qs.get(x.questionId)!, locale))}
        taskLabels={tasks.map((x) => x.no)}
        initialResponses={state.responses}
        deadline={deadline}
        saveAction={saveExamAnswerAction}
        submitAction={submitExamAction}
        resultPath={`/exam/result/${resultId}`}
      />
    </div>
  );
}
