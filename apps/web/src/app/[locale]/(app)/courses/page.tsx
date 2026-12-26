import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card } from '@/components/ui/card';
import { pageTitle } from '@/lib/page-title';
import { Progress } from '@/components/ui/progress';

export const generateMetadata = pageTitle('nav.courses');

export default async function Courses({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('courses');
  const courses = await db.course.findMany({
    where: { status: 'published', locales: { has: locale } },
    include: { _count: { select: { lessons: true } }, enrollments: { where: { userId: user.id } } },
    orderBy: { createdAt: 'desc' },
  });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      {courses.length === 0 && (
        <Card className="space-y-2 text-center" data-testid="courses-empty">
          <p className="font-medium">{t('empty')}</p>
          <p className="text-sm text-muted-foreground">{t('emptyHint')}</p>
          <Link
            href="/map"
            className="text-sm font-medium text-primary underline underline-offset-2"
          >
            {t('emptyCta')}
          </Link>
        </Card>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {courses.map((c) => {
          const e = c.enrollments[0];
          const done = e?.completedLessons ?? 0;
          return (
            <Link key={c.id} href={`/courses/${c.id}`} data-testid="course-card">
              <Card className="space-y-2 hover:bg-muted">
                <p className="font-semibold">{c.title}</p>
                {c.description && <p className="text-sm text-muted-foreground">{c.description}</p>}
                <Progress value={c._count.lessons ? done / c._count.lessons : 0} />
                <p className="text-xs text-muted-foreground">
                  {t('progress', { done, total: c._count.lessons })}
                </p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
