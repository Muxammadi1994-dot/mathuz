import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { proofView } from '@/lib/services/proofs';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MathText } from '@/components/math/math-text';
import { ProofSolver } from '@/components/proofs/proof-solver';

/** A "prove that…" task: the student writes (or photographs) the proof, the AI grades it by the rubric. */
export default async function ProofPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const task = await db.proofTask.findUnique({
    where: { id },
    include: { skill: { select: { title: true, topicId: true } } },
  });
  if (!task) notFound();
  const t = await getTranslations('proofs');
  const v = proofView(task, locale);
  const last = await db.proofAttempt.findFirst({
    where: { userId: user.id, taskId: id },
    orderBy: { createdAt: 'desc' },
    select: { score: true, maxPoints: true },
  });
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {task.skill.topicId && (
        <Link
          href={`/learn/${task.skill.topicId}`}
          className="text-sm text-primary underline underline-offset-2"
        >
          ← {loc(task.skill.title, locale)}
        </Link>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-xl font-bold">{t('title')}</h1>
        <Badge tone="muted">{t(`method.${task.method}`)}</Badge>
        <Badge tone={task.difficulty === 3 ? 'warning' : 'default'}>
          {t(`difficulty.${task.difficulty}`)}
        </Badge>
        {last && (
          <Badge tone="success" data-testid="proof-best">
            {t('lastScore', { score: last.score, max: last.maxPoints })}
          </Badge>
        )}
      </div>
      <Card className="space-y-2">
        <MathText as="p" text={v.statement} className="text-lg" data-testid="proof-statement" />
        {v.figure && (
          <p className="text-sm text-muted-foreground">
            {t('figure')}: <MathText text={v.figure} />
          </p>
        )}
        <details className="text-sm">
          <summary className="cursor-pointer text-primary">
            {t('rubricTitle', { max: v.maxPoints })}
          </summary>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {v.rubric.map((r, i) => (
              <li key={i}>
                <MathText text={r.criterion} /> — {t('points', { n: r.points })}
              </li>
            ))}
          </ul>
        </details>
      </Card>
      <ProofSolver taskId={task.id} rubric={v.rubric} />
    </div>
  );
}
