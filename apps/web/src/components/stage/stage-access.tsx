import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';
import { Link } from '@/i18n/navigation';
import type { StageResolution } from '@/lib/services/lesson-engine';
import { LessonLocked } from '@/components/plans/lesson-locked';
import { LessonPreparing } from '@/components/stage/lesson-preparing';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/**
 * Renders a board lesson resolution: preparing / locked / failed, or the lesson (via `children`) with the
 * showcase / teaser / upgrade notice of the plan.
 */
export async function StageAccess({
  r,
  backHref,
  review = [],
  before,
  children,
}: {
  /** shown above the lesson (e.g. the review of earlier misunderstandings) */
  before?: ReactNode;
  r: StageResolution;
  backHref: string;
  /** weak prerequisites of this student: suggest a quick review before the lesson */
  review?: { id: string; title: string }[];
  children: (lesson: Extract<StageResolution, { state: 'ready' }>['lesson']) => ReactNode;
}) {
  const t = await getTranslations('stageAccess');
  if (r.state === 'preparing') return <LessonPreparing progress={r.progress} />;
  if (r.state === 'locked') return <LessonLocked reason={r.reason} backHref={backHref} />;
  if (r.state === 'failed')
    return (
      <Card className="mx-auto max-w-xl space-y-3 text-center" data-testid="lesson-failed">
        <p className="font-semibold">{t('failed')}</p>
        {r.error && <p className="text-xs text-muted-foreground">{r.error}</p>}
        <Button asChild variant="outline">
          <Link href={backHref}>{t('basic')}</Link>
        </Button>
      </Card>
    );
  const level = t(`depth.${r.depth}`);
  return (
    <div className="space-y-2">
      {r.banner && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 p-3 text-sm"
          data-testid={`stage-${r.banner}`}
        >
          <span className="flex-1">
            {r.banner === 'showcase' ? t('showcase', { level }) : t('teaser', { level })}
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
      {review.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm"
          data-testid="stage-review"
        >
          <span>{t('review')}</span>
          {review.map((x) => (
            <Link
              key={x.id}
              href={`/practice/${x.id}`}
              className="rounded-full border border-warning/50 bg-card px-2 py-0.5 text-xs hover:bg-muted"
            >
              {x.title}
            </Link>
          ))}
        </div>
      )}
      {before}
      {children(r.lesson)}
    </div>
  );
}
