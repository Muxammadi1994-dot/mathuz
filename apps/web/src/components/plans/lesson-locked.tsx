import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/** Shown instead of a board lesson that the student's plan cannot have written (or when the AI budget is spent). */
export async function LessonLocked({ reason, backHref }: { reason: string; backHref?: string }) {
  const t = await getTranslations('lessonLocked');
  const budget = reason === 'budget';
  return (
    <Card className="mx-auto max-w-xl space-y-3 text-center" data-testid="lesson-locked">
      <p className="text-lg font-semibold">{budget ? t('busyTitle') : t('title')}</p>
      <p className="text-sm text-muted-foreground">{budget ? t('busy') : t('text')}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {!budget && (
          <Button asChild>
            <Link href="/plans">{t('plans')}</Link>
          </Button>
        )}
        {backHref && (
          <Button asChild variant="outline">
            <Link href={backHref}>{t('basic')}</Link>
          </Button>
        )}
      </div>
    </Card>
  );
}
