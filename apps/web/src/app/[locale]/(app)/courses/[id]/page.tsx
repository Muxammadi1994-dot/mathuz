import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { CheckCircle2, PlayCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { courseForStudent } from '@/lib/services/courses';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn, loc } from '@/lib/utils';

export default async function CoursePage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const data = await courseForStudent(user.id, id);
  if (!data) notFound();
  const { course, enrollment, skills } = data;
  const skillTitle = new Map(skills.map((s) => [s.id, s.title]));
  const t = await getTranslations('courses');
  const total = course.lessons.length;
  const current = course.lessons[enrollment.lessonIndex];
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{course.title}</h1>
      {course.description && <p className="text-muted-foreground">{course.description}</p>}
      <Progress value={total ? enrollment.completedLessons / total : 0} />
      <p className="text-sm">{t('progress', { done: enrollment.completedLessons, total })}</p>
      {current ? (
        <Button asChild size="lg" data-testid="course-continue">
          <Link href={`/courses/${course.id}/lesson/${current.id}`}>
            <PlayCircle className="h-5 w-5" aria-hidden />{' '}
            {enrollment.lessonIndex === 0 && enrollment.step === 0 ? t('start') : t('continue')}:{' '}
            {current.title}
          </Link>
        </Button>
      ) : (
        <p className="font-medium text-success" data-testid="course-done">
          {t('allDone')}
        </p>
      )}
      <ol className="space-y-2">
        {course.lessons.map((l) => {
          const done = l.order < enrollment.lessonIndex;
          const here = l.order === enrollment.lessonIndex;
          return (
            <li key={l.id}>
              <Link href={`/courses/${course.id}/lesson/${l.id}`}>
                <Card
                  className={cn(
                    'flex items-center gap-3 p-3 hover:bg-muted',
                    here && 'border-primary',
                  )}
                >
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 text-success" aria-hidden />
                  ) : (
                    <span className="w-5 text-center text-sm text-muted-foreground">
                      {l.order + 1}
                    </span>
                  )}
                  <span className="flex-1">{l.title}</span>
                  {here && <span className="text-xs text-primary">{t('current')}</span>}
                  {done && <span className="text-xs text-success">{t('completed')}</span>}
                </Card>
              </Link>
              {l.skillIds.some((x) => skillTitle.has(x)) && (
                <div className="mt-1 flex flex-wrap gap-1 pl-8" data-testid="lesson-concepts">
                  {l.skillIds
                    .filter((x) => skillTitle.has(x))
                    .map((x) => (
                      <Link
                        key={x}
                        href={`/practice/${x}`}
                        className="rounded-full border px-2 py-0.5 text-xs hover:bg-muted"
                        title={t('practiceConcept')}
                      >
                        {loc(skillTitle.get(x), locale)}
                      </Link>
                    ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
