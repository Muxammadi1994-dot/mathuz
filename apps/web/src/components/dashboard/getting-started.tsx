import { getTranslations } from 'next-intl/server';
import { CheckCircle2, Circle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { StartStep } from '@/lib/services/onboarding';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { hideStartAction } from '@/app/[locale]/(app)/dashboard/actions';

/** First-steps checklist on the dashboard: what to do in the first days and where the guide is. */
export async function GettingStarted({
  steps,
  done,
}: {
  steps: { id: StartStep; done: boolean; href: string }[];
  done: number;
}) {
  const t = await getTranslations('start');
  const next = steps.find((s) => !s.done);
  return (
    <Card className="space-y-3 border-primary/40" data-testid="getting-started">
      <div className="flex flex-wrap items-center gap-2">
        <CardTitle className="mr-auto">{t('title')}</CardTitle>
        <span className="text-sm text-muted-foreground">
          {t('progress', { done, total: steps.length })}
        </span>
      </div>
      <p className="text-sm text-muted-foreground">{t('lead')}</p>
      <Progress value={done / steps.length} />
      <ol className="space-y-2">
        {steps.map((s) => (
          <li key={s.id}>
            <Link
              href={s.href}
              className={`flex items-start gap-3 rounded-lg border border-border p-3 hover:bg-muted ${s.id === next?.id ? 'border-primary' : ''}`}
              data-testid={`step-${s.id}`}
              data-done={s.done}
            >
              {s.done ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              )}
              <span className="flex-1">
                <span
                  className={`block font-medium ${s.done ? 'text-muted-foreground line-through' : ''}`}
                >
                  {t(`steps.${s.id}.title`)}
                </span>
                {!s.done && (
                  <span className="block text-sm text-muted-foreground">
                    {t(`steps.${s.id}.hint`)}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm" data-testid="open-guide">
          <Link href="/guide">{t('guide')}</Link>
        </Button>
        <form action={hideStartAction}>
          <Button type="submit" size="sm" variant="ghost" data-testid="hide-start">
            {t('hide')}
          </Button>
        </form>
      </div>
    </Card>
  );
}
