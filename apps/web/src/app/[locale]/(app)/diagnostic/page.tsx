import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DIAGNOSTIC_MIN } from '@/lib/services/diagnostic';
import { pageTitle } from '@/lib/page-title';
import { startDiagnosticAction } from './actions';

export const generateMetadata = pageTitle('diagnostic.title');

export default async function DiagnosticIntro({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['student']);
  const t = await getTranslations('diagnostic');
  return (
    <Card className="mx-auto max-w-lg space-y-4">
      <CardTitle as="h1">{t('title')}</CardTitle>
      <p className="text-muted-foreground">{t('intro', { count: `${DIAGNOSTIC_MIN}–25` })}</p>
      <form action={startDiagnosticAction}>
        <Button type="submit" data-testid="diag-start">
          {t('start')}
        </Button>
      </form>
    </Card>
  );
}
