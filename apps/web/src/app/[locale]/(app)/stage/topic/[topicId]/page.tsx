import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { markMilestone } from '@/lib/services/onboarding';
import { db } from '@/lib/db';
import { resolveTopicStage } from '@/lib/services/lesson-engine';
import '@/lib/jobs/handlers';
import { voiceProvider } from '@/lib/voice/provider';
import { LessonLocked } from '@/components/plans/lesson-locked';
import { LessonPreparing } from '@/components/stage/lesson-preparing';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
  const t = await getTranslations('stageAccess');
  if (r.state === 'preparing') return <LessonPreparing progress={r.progress} />;
  if (r.state === 'locked')
    return <LessonLocked reason={r.reason} backHref={`/learn/${topicId}`} />;
  if (r.state === 'failed')
    return (
      <Card className="mx-auto max-w-xl space-y-3 text-center" data-testid="lesson-failed">
        <p className="font-semibold">{t('failed')}</p>
        {r.error && <p className="text-xs text-muted-foreground">{r.error}</p>}
        <Button asChild variant="outline">
          <Link href={`/learn/${topicId}`}>{t('basic')}</Link>
        </Button>
      </Card>
    );
  return (
    <div className="space-y-2">
      {r.banner && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm"
          data-testid={`stage-${r.banner}`}
        >
          <span className="flex-1">
            {r.banner === 'showcase'
              ? t('showcase', { level: t(`depth.${r.depth}`) })
              : t('teaser', { level: t(`depth.${r.depth}`) })}
          </span>
          <Button asChild size="sm">
            <Link href="/plans">{t('cta')}</Link>
          </Button>
        </div>
      )}
      {r.upgrade && !r.banner && (
        <p className="text-xs text-muted-foreground" data-testid="stage-upgrade">
          {t('upgrade', { level: t(`depth.${r.upgrade}`) })}{' '}
          <Link href="/plans" className="text-primary underline underline-offset-2">
            {t('cta')}
          </Link>
        </p>
      )}
      <StagePlayer
        source={{ kind: 'topic', id: topicId }}
        lesson={r.lesson}
        locale={locale}
        voice={voiceProvider()}
      />
    </div>
  );
}
