import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { BookSolutions } from '@/components/books/book-solutions';
import { courseLessonProblems } from '@/lib/services/book-problems';

/** The textbook exercises of a course lesson with full worked solutions ("to'liq ishlanishi"). */
export default async function CourseLessonSolutions({
  params,
}: {
  params: Promise<{ locale: string; id: string; lessonId: string }>;
}) {
  const { locale, id, lessonId } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const lesson = await db.courseLesson.findFirst({
    where: { id: lessonId, courseId: id },
    include: { course: true },
  });
  if (!lesson || (lesson.course.status !== 'published' && user.role !== 'admin')) notFound();
  const t = await getTranslations('bookSolutions');
  const problems = await courseLessonProblems(lesson.id);
  return (
    <div className="space-y-3">
      <Link
        href={`/courses/${id}/lesson/${lesson.id}`}
        className="text-sm text-primary underline underline-offset-2"
      >
        ← {lesson.title}
      </Link>
      <h1 className="text-2xl font-bold">{t('lessonTitle', { title: lesson.title })}</h1>
      <p className="text-sm text-muted-foreground">{t('hint')}</p>
      <BookSolutions problems={problems} showCheck={user.role === 'admin'} />
    </div>
  );
}
