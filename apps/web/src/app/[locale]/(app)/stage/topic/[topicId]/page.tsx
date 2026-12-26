import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { stageLessonSchema, type Locale, type StageLesson } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { resolveTopicStage, weakPrerequisites } from '@/lib/services/lesson-engine';
import { topicSkills } from '@/lib/services/curriculum';
import '@/lib/jobs/handlers';
import { sttProvider, voiceProvider } from '@/lib/voice/provider';
import { StageAccess } from '@/components/stage/stage-access';
import { openNotes } from '@/lib/services/review';
import { ReviewNotes } from '@/components/review/review-notes';
import { StagePlayerClient as StagePlayer } from '@/components/stage/stage-loader';

export default async function TopicStage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; topicId: string }>;
  searchParams: Promise<{ step?: string; lesson?: string }>;
}) {
  const { locale, topicId } = await params;
  const sp = await searchParams;
  const askedStep = Number(sp.step);
  setRequestLocale(locale);
  const user = await requireUser();
  // admin preview of one stored lesson (any level), without starting any AI work
  if (user.role === 'admin' && sp.lesson) {
    const row = await db.lesson.findFirst({ where: { id: sp.lesson, topicId } });
    const parsed = row ? stageLessonSchema.safeParse(row.contentJson) : null;
    if (!row || !parsed?.success) notFound();
    const lesson = row.contentJson as unknown as StageLesson;
    return (
      <StagePlayer
        source={{ kind: 'topic', id: topicId }}
        lesson={lesson}
        locale={row.locale}
        voice={voiceProvider(locale)}
        mic={sttProvider()}
        startStep={
          Number.isInteger(askedStep) && askedStep >= 0
            ? Math.min(askedStep, lesson.steps.length - 1)
            : 0
        }
      />
    );
  }
  if (user.role === 'student') await markMilestone(user.id, 'lesson');
  if (!(await db.topic.findUnique({ where: { id: topicId } }))) notFound();
  const r = await resolveTopicStage(topicId, locale as Locale, user);
  const review =
    r.state === 'ready' ? await weakPrerequisites(user.id, topicId, locale as Locale) : [];
  const saved = await db.stageProgress.findUnique({
    where: { userId_topicId: { userId: user.id, topicId } },
  });
  // what the student did not understand in earlier lessons is revisited first (no AI cost)
  const notes =
    user.role === 'student' && r.state === 'ready'
      ? await openNotes(user.id, locale, { limit: 3, topicId })
      : [];
  const resume = saved && !saved.completed ? saved.step : 0;
  const firstSkill = (await topicSkills(topicId))[0]?.id;
  return (
    <StageAccess
      r={r}
      backHref={`/learn/${topicId}`}
      review={review}
      before={notes.length ? <ReviewNotes notes={notes} compact /> : null}
    >
      {(lesson) => (
        <StagePlayer
          source={{ kind: 'topic', id: topicId }}
          lesson={lesson}
          locale={locale}
          voice={voiceProvider(locale)}
          mic={sttProvider()}
          practiceSkillId={firstSkill}
          startStep={Math.min(
            Number.isInteger(askedStep) && askedStep >= 0 ? askedStep : resume,
            lesson.steps.length - 1,
          )}
        />
      )}
    </StageAccess>
  );
}
