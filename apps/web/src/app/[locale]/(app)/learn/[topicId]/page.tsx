import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { bookRefs } from '@/lib/services/book-kb';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { topicSkills } from '@/lib/services/curriculum';
import { LessonPlayer } from '@/components/lesson/lesson-player';
import { voiceProvider } from '@/lib/voice/provider';

export default async function LearnPage({
  params,
}: {
  params: Promise<{ locale: string; topicId: string }>;
}) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  if (user.role === 'student') await markMilestone(user.id, 'lesson');
  const topic = await db.topic.findUnique({ where: { id: topicId } });
  if (!topic) notFound();
  const skills = await topicSkills(topicId);
  const refs = await bookRefs(skills.map((s) => s.id));
  const t = await getTranslations('books');
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {refs.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm" data-testid="book-refs">
          <span className="text-muted-foreground">{t('inBooks')}:</span>
          {[...new Map(refs.map((r) => [r.courseId + r.pageFrom, r])).values()].map((r) => (
            <Link
              key={r.courseId + r.pageFrom}
              href={`/courses/${r.courseId}`}
              className="text-primary underline underline-offset-2"
            >
              {t('inBook', { book: r.bookTitle, from: r.pageFrom, to: r.pageTo })}
            </Link>
          ))}
        </div>
      )}
      <LessonPlayer
        topicId={topicId}
        locale={locale}
        practiceSkillId={skills[0]?.id}
        voice={voiceProvider()}
      />
    </div>
  );
}
