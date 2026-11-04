import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Card } from '@/components/ui/card';
import { env } from '@/lib/env';

/** A new teacher / centre account waits here until an administrator approves it. */
export default async function Pending({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser();
  const t = await getTranslations('pending');
  const email = env().SUPPORT_EMAIL;
  return (
    <Card className="mx-auto max-w-lg space-y-2" data-testid="pending-approval">
      <h1 className="text-xl font-bold">{t('title')}</h1>
      <p>{t('text')}</p>
      <p className="text-sm text-muted-foreground">{t('meanwhile')}</p>
      {email && (
        <p className="text-sm">
          {t('contact')}:{' '}
          <a href={`mailto:${email}`} className="text-primary underline">
            {email}
          </a>
        </p>
      )}
    </Card>
  );
}
