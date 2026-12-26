import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { getEnrollment } from '@/lib/services/courses';
import { resolveCourseStage } from '@/lib/services/lesson-engine';
import '@/lib/jobs/handlers';
import { StageAccess } from '@/components/stage/stage-access';
import { openNotes } from '@/lib/services/review';
import { ReviewNotes } from '@/components/review/review-notes';
import { sttProvider, voiceProvider } from '@/lib/voice/provider';
import { StagePlayerClient } from '@/components/stage/stage-loader';
import { courseLessonProblems } from '@/lib/services/book-problems';

/** A course lesson taught on the board by the AI; resumes from the saved step (SPEC-2 §4). */
export default async function CourseLessonPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string; lessonId: string }>;
  searchParams: Promise<{ step?: string }>;
}) {
  const { locale, id, lessonId } = await params;
  const askedStep = Number((await searchParams).step);
  setRequestLocale(locale);
  const user = await requireUser();
  if (user.role === 'student') await markMilestone(user.id, 'lesson');
  const lesson = await db.courseLesson.findFirst({
    where: { id: lessonId, courseId: id },
    include: { course: true },
  });
  if (!lesson || (lesson.course.status !== 'published' && user.role !== 'admin')) notFound();
  const t = await getTranslations('courses');
  const enrollment = await getEnrollment(user.id, id);
  const r = await resolveCourseStage(lesson.id, locale as Locale, user);
  const resume = enrollment.lessonIndex === lesson.order ? enrollment.step : 0;
  const asked = Number.isInteger(askedStep) && askedStep >= 0 ? askedStep : null;
  const notes =
    user.role === 'student' && r.state === 'ready'
      ? await openNotes(user.id, locale, { limit: 3 })
      : [];
  const [next, problems] = await Promise.all([
    db.courseLesson.findFirst({
      where: { courseId: id, order: lesson.order + 1 },
      select: { id: true },
    }),
    courseLessonProblems(lesson.id),
  ]);
  return (
    <div className="space-y-2">
      <nav className="flex items-center justify-between text-sm">
        <Link href={`/courses/${id}`} className="text-primary underline underline-offset-2">
          ← {lesson.course.title}
        </Link>
        <span className="text-muted-foreground">
          {problems.length > 0 && (
            <>
              <Link
                href={`/courses/${id}/lesson/${lesson.id}/solutions`}
                className="text-primary underline underline-offset-2"
                data-testid="lesson-solutions"
              >
                {t('solutions', { n: problems.length })}
              </Link>
              {' · '}
            </>
          )}
          {t('lesson', { n: lesson.order + 1 })}
          {next && (
            <>
              {' · '}
              <Link
                href={`/courses/${id}/lesson/${next.id}`}
                className="text-primary underline underline-offset-2"
                data-testid="next-lesson"
              >
                {t('lesson', { n: lesson.order + 2 })} →
              </Link>
            </>
          )}
        </span>
      </nav>
      <StageAccess
        r={r}
        backHref={`/courses/${id}`}
        before={notes.length ? <ReviewNotes notes={notes} compact /> : null}
      >
        {(content) => (
          <StagePlayerClient
            key={lesson.id}
            source={{ kind: 'course', id: lesson.id }}
            lesson={content}
            locale={locale}
            voice={voiceProvider(locale)}
            mic={sttProvider()}
            startStep={asked === null ? resume : Math.min(asked, content.steps.length - 1)}
          />
        )}
      </StageAccess>
    </div>
  );
}
