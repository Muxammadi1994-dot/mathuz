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
import { voiceProvider } from '@/lib/voice/provider';
import { StagePlayerClient } from '@/components/stage/stage-loader';

/** A course lesson taught on the board by the AI; resumes from the saved step (SPEC-2 §4). */
export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ locale: string; id: string; lessonId: string }>;
}) {
  const { locale, id, lessonId } = await params;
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
  const startStep = enrollment.lessonIndex === lesson.order ? enrollment.step : 0;
  const next = await db.courseLesson.findFirst({
    where: { courseId: id, order: lesson.order + 1 },
    select: { id: true },
  });
  return (
    <div className="space-y-2">
      <nav className="flex items-center justify-between text-sm">
        <Link href={`/courses/${id}`} className="text-primary underline underline-offset-2">
          ← {lesson.course.title}
        </Link>
        <span className="text-muted-foreground">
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
      <StageAccess r={r} backHref={`/courses/${id}`}>
        {(content) => (
          <StagePlayerClient
            key={lesson.id}
            source={{ kind: 'course', id: lesson.id }}
            lesson={content}
            locale={locale}
            voice={voiceProvider()}
            startStep={startStep}
          />
        )}
      </StageAccess>
    </div>
  );
}
