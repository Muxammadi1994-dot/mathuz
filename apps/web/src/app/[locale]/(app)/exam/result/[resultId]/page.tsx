import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loadExam } from '@/lib/services/exam';
import { loc, taskLabel } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function ExamResult({
  params,
}: {
  params: Promise<{ locale: string; resultId: string }>;
}) {
  const { locale, resultId } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const { state, track, format } = await loadExam(user.id, resultId);
  if (!state.done) redirect(`/${locale}/exam/run/${resultId}`);
  const t = await getTranslations('exam');
  const li = ['uz', 'ru', 'en'].indexOf(locale);
  const wrong = [...new Set((state.tasks ?? []).filter((x) => !x.correct).map((x) => x.skillId))];
  const skills = await db.skill.findMany({
    where: { id: { in: wrong } },
    select: { id: true, title: true },
  });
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
          {(state.tasks ?? []).map((x) => (
            <Badge
              key={x.no}
              tone={x.correct ? 'success' : 'danger'}
              title={x.correct ? t('correct') : t('wrong')}
            >
              {taskLabel(x.no)}
            </Badge>
          ))}
        </div>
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
