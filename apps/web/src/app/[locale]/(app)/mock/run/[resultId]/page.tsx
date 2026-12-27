import { setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loadMock } from '@/lib/services/mock';
import { toPublic } from '@/lib/services/practice';
import { MockRunner } from '@/components/mock/mock-runner';

export default async function MockRun({
  params,
}: {
  params: Promise<{ locale: string; resultId: string }>;
}) {
  const { locale, resultId } = await params;
  setRequestLocale(locale);
  const user = await requireLearner();
  const { state, section, deadline } = await loadMock(user.id, resultId);
  if (state.module === 'done' || !section) redirect(`/${locale}/mock/result/${resultId}`);
  const qs = await db.question.findMany({ where: { id: { in: section.questionIds } } });
  const order = new Map(section.questionIds.map((id, i) => [id, i]));
  qs.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
  return (
    <div className="mx-auto max-w-3xl">
      <MockRunner
        key={section.id}
        resultId={resultId}
        moduleNo={state.module === 'm1' ? 1 : 2}
        questions={qs.map((q) => toPublic(q, locale, { exam: true }))}
        sat
        initialResponses={state.responses}
        deadline={deadline}
      />
    </div>
  );
}
