import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DIAGNOSTIC_MIN } from '@/lib/services/diagnostic';
import { startDiagnosticAction } from './actions';

export default async function DiagnosticIntro({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['student']);
  const t = await getTranslations('diagnostic');
  return (
    <Card className="mx-auto max-w-lg space-y-4">
      <CardTitle>{t('title')}</CardTitle>
      <p className="text-muted-foreground">{t('intro', { count: `${DIAGNOSTIC_MIN}–25` })}</p>
      <form action={startDiagnosticAction}>
        <Button type="submit" data-testid="diag-start">
          {t('start')}
        </Button>
      </form>
    </Card>
  );
}
