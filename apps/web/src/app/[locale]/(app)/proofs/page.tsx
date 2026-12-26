import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { bestProofScores, proofView } from '@/lib/services/proofs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { pageTitle } from '@/lib/page-title';
import { MathText } from '@/components/math/math-text';

export const generateMetadata = pageTitle('nav.proofs');

/** All "prove that…" tasks, by grade (the student's grade first). */
export default async function ProofsList({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ grade?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('proofs');
  const raw = (await searchParams).grade;
  const g = raw === 'all' ? null : Number(raw) || user.grade || null;
  const tasks = await db.proofTask.findMany({
    where: g ? { grade: g } : {},
    orderBy: [{ grade: 'asc' }, { difficulty: 'asc' }, { id: 'asc' }],
    take: 200,
  });
  const best = await bestProofScores(
    user.id,
    tasks.map((x) => x.id),
  );
  const grades = (
    await db.proofTask.groupBy({ by: ['grade'], _count: { _all: true }, orderBy: { grade: 'asc' } })
  ).map((r) => r.grade);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('listTitle')}</h1>
      <p className="text-sm text-muted-foreground">{t('listHint')}</p>
      <nav className="flex flex-wrap gap-1" aria-label={t('grade')}>
        <Link
          href="/proofs?grade=all"
          className={`rounded-full border px-3 py-1 text-sm ${!g ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}
        >
          {t('all')}
        </Link>
        {grades.map((x) => (
          <Link
            key={x}
            href={`/proofs?grade=${x}`}
            className={`rounded-full border px-3 py-1 text-sm ${g === x ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}
          >
            {t('gradeN', { n: x })}
          </Link>
        ))}
      </nav>
      {tasks.length === 0 && <p className="text-sm text-muted-foreground">{t('none')}</p>}
      <div className="grid gap-2 md:grid-cols-2">
        {tasks.map((task) => {
          const v = proofView(task, locale);
          const b = best.get(task.id);
          return (
            <Link key={task.id} href={`/proofs/${task.id}`} data-testid="proof-link">
              <Card className="h-full space-y-1 hover:border-primary/50">
                <div className="flex flex-wrap gap-1">
                  <Badge tone="muted">{t('gradeN', { n: task.grade })}</Badge>
                  <Badge tone="muted">{t(`method.${task.method}`)}</Badge>
                  {b !== undefined && (
                    <Badge tone={b >= task.maxPoints ? 'success' : 'warning'}>
                      {b}/{task.maxPoints}
                    </Badge>
                  )}
                </div>
                <MathText as="p" text={v.statement} className="text-sm" />
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
