import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { getOrCreateTopicStage } from '@/lib/services/stage';
import { voiceProvider } from '@/lib/voice/provider';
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
  const lesson = await getOrCreateTopicStage(topicId, locale as Locale, user.id);
  return (
    <StagePlayer
      source={{ kind: 'topic', id: topicId }}
      lesson={lesson}
      locale={locale}
      voice={voiceProvider()}
    />
  );
}
