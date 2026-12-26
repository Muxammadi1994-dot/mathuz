import { getTranslations } from 'next-intl/server';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { AutoRefresh } from '@/components/ui/auto-refresh';

/** Shown while the AI teacher writes a lesson in the background (plan → segments → check). */
export async function LessonPreparing({
  progress,
}: {
  progress: { phase: string; done: number; total: number } | null;
}) {
  const t = await getTranslations('preparing');
  const share = !progress
    ? 0.03
    : progress.phase === 'plan'
      ? 0.08
      : 0.1 + 0.9 * (progress.done / Math.max(1, progress.total));
  return (
    <Card className="mx-auto max-w-xl space-y-3 text-center" data-testid="lesson-preparing">
      <AutoRefresh active ms={3000} />
      <h1 className="text-lg font-semibold">{t('title')}</h1>
      <Progress value={share} />
      <p className="text-sm text-muted-foreground">
        {!progress || progress.phase === 'plan'
          ? t('plan')
          : t('segments', { done: progress.done, total: progress.total })}
      </p>
      <p className="text-xs text-muted-foreground">{t('note')}</p>
    </Card>
  );
}
