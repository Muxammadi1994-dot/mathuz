import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/input';
import { AutoRefresh } from '@/components/ui/auto-refresh';
import { pregenerateAction, savePlanAction, togglePublishAction } from '../actions';

export default async function AdminCourse({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const course = await db.course.findUnique({
    where: { id },
    include: {
      lessons: { orderBy: { order: 'asc' }, include: { contents: { select: { locale: true } } } },
      book: true,
    },
  });
  if (!course) notFound();
  const t = await getTranslations('courses');
  const planText = course.lessons
    .map(
      (l) =>
        `${l.order + 1}. ${l.title}${l.objectives.length ? ` | ${l.objectives.join('; ')}` : ''}${l.pageFrom ? ` | p.${l.pageFrom}-${l.pageTo ?? l.pageFrom}` : ''}`,
    )
    .join('\n');
  const writing = await db.job.count({
    where: {
      type: 'lesson.write',
      status: { in: ['queued', 'running'] },
      OR: course.lessons.map((l) => ({ payload: { path: ['lessonId'], equals: l.id } })),
    },
  });
  return (
    <div className="space-y-4">
      <AutoRefresh active={writing > 0} ms={3000} />
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{course.title}</h1>
        <Badge
          tone={course.status === 'published' ? 'success' : 'muted'}
          data-testid="course-status"
        >
          {t(course.status)}
        </Badge>
        <form action={togglePublishAction.bind(null, course.id)}>
          <Button size="sm" type="submit" data-testid="toggle-publish">
            {course.status === 'published' ? t('unpublish') : t('publish')}
          </Button>
        </form>
      </div>
      {course.book && (
        <p className="text-sm text-muted-foreground">
          {t('fromBook', { title: course.book.title })}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {course.locales.map((l) => (
          <form key={l} action={pregenerateAction.bind(null, course.id, l)}>
            <Button size="sm" variant="outline" type="submit" data-testid={`pregenerate-${l}`}>
              {t('pregenerate', { locale: l.toUpperCase() })}
            </Button>
          </form>
        ))}
      </div>
      <Card className="space-y-2">
        <CardTitle className="text-base">{t('plan')}</CardTitle>
        <ol className="space-y-1 text-sm" data-testid="plan-list">
          {course.lessons.map((l) => (
            <li key={l.id} className="flex flex-wrap items-center gap-2">
              <span className="w-8 text-muted-foreground">{l.order + 1}.</span>
              <span className="mr-auto">{l.title}</span>
              {l.contents.map((c) => (
                <Badge key={c.locale} tone="success">
                  {c.locale}
                </Badge>
              ))}
              <Link
                href={`/courses/${course.id}/lesson/${l.id}?preview=1`}
                className="text-primary underline underline-offset-2"
              >
                {t('preview')}
              </Link>
            </li>
          ))}
        </ol>
        <form action={savePlanAction.bind(null, course.id)} className="space-y-2 pt-2">
          <Textarea
            name="plan"
            rows={Math.min(20, course.lessons.length + 3)}
            defaultValue={planText}
            aria-label={t('plan')}
            className="font-mono text-xs"
          />
          <Button size="sm" type="submit" variant="outline">
            {t('savePlan')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
