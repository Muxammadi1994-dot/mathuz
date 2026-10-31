import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { LessonPlayer } from '@/components/lesson/lesson-player';
import { voiceProvider } from '@/lib/voice/provider';

export default async function LearnPage({
  params,
}: {
  params: Promise<{ locale: string; topicId: string }>;
}) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);
  await requireUser();
  const topic = await db.topic.findUnique({
    where: { id: topicId },
    include: { skills: { orderBy: { order: 'asc' }, take: 1 } },
  });
  if (!topic) notFound();
  return (
    <div className="mx-auto max-w-3xl">
      <LessonPlayer
        topicId={topicId}
        locale={locale}
        practiceSkillId={topic.skills[0]?.id}
        voice={voiceProvider()}
      />
    </div>
  );
}
