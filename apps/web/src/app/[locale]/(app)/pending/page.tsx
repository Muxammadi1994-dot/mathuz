import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { Card } from '@/components/ui/card';
import { SupportContacts } from '@/components/plans/payment-details';

/** A new teacher / centre account waits here until an administrator approves it. */
export default async function Pending({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser();
  const t = await getTranslations('pending');
  return (
    <Card className="mx-auto max-w-lg space-y-2" data-testid="pending-approval">
      <h1 className="text-xl font-bold">{t('title')}</h1>
      <p>{t('text')}</p>
      <p className="text-sm text-muted-foreground">{t('meanwhile')}</p>
      <p className="text-sm">
        <SupportContacts />
      </p>
    </Card>
  );
}
