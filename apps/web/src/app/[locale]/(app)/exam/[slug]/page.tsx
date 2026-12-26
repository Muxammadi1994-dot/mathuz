import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { type ExamFormat, examMaxPoints } from '@mathuz/content';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { startExamAction } from '../actions';

export default async function ExamIntro({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  await requireUser(['student']);
  const track = await db.track.findUnique({ where: { slug } });
  if (!track?.examFormat) notFound();
  const f = track.examFormat as unknown as ExamFormat;
  const t = await getTranslations('exam');
  // a task with parts a) and b) is one task ("36a", "36b" → 36)
  const count = (ts: { no: string }[]) => new Set(ts.map((x) => x.no.replace(/[a-z]$/, ''))).size;
  const tasks = count(f.parts.flatMap((p) => p.tasks));
  const li = ['uz', 'ru', 'en'].indexOf(locale);
  return (
    <Card className="mx-auto max-w-xl space-y-3">
      <CardTitle as="h1">{loc(track.title, locale)}</CardTitle>
      <p className="font-medium">{t('intro')}</p>
      <ul className="list-disc pl-5 text-sm" data-testid="exam-format">
        <li>{t('minutes', { n: f.minutes })}</li>
        <li>{t('tasks', { n: tasks })}</li>
        {f.parts.map((p) => (
          <li key={p.id}>
            {p.title[li] ?? p.title[0]}: {count(p.tasks)}
          </li>
        ))}
        <li>{t('maxPoints', { n: examMaxPoints(f) })}</li>
      </ul>
      <p className="text-xs text-muted-foreground">{f.note[li] ?? f.note[0]}</p>
      <form action={startExamAction.bind(null, slug)}>
        <Button type="submit" data-testid="exam-start">
          {t('start')}
        </Button>
      </form>
    </Card>
  );
}
