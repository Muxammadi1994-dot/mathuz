import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { resolveTopicStage, weakPrerequisites } from '@/lib/services/lesson-engine';
import '@/lib/jobs/handlers';
import { voiceProvider } from '@/lib/voice/provider';
import { StageAccess } from '@/components/stage/stage-access';
import { StagePlayerClient as StagePlayer } from '@/components/stage/stage-loader';

export default async function TopicStage({
  params,
}: {
  params: Promise<{ locale: string; topicId: string }>;
}) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  if (user.role === 'student') await markMilestone(user.id, 'lesson');
  if (!(await db.topic.findUnique({ where: { id: topicId } }))) notFound();
  const r = await resolveTopicStage(topicId, locale as Locale, user);
  const review =
    r.state === 'ready' ? await weakPrerequisites(user.id, topicId, locale as Locale) : [];
  const saved = await db.stageProgress.findUnique({
    where: { userId_topicId: { userId: user.id, topicId } },
  });
  return (
    <StageAccess r={r} backHref={`/learn/${topicId}`} review={review}>
      {(lesson) => (
        <StagePlayer
          source={{ kind: 'topic', id: topicId }}
          lesson={lesson}
          locale={locale}
          voice={voiceProvider()}
          startStep={saved && !saved.completed ? Math.min(saved.step, lesson.steps.length - 1) : 0}
        />
      )}
    </StageAccess>
  );
}
