import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { SupportContacts } from '@/components/plans/payment-details';
import { pageTitle } from '@/lib/page-title';
import { ForgotForm } from './forgot-form';

export const generateMetadata = pageTitle('auth.forgotTitle', { robots: { index: false } });

export default async function ForgotPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <Card className="space-y-4">
        <CardTitle as="h1">{t('forgotTitle')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('forgotHint')}</p>
        <ForgotForm />
        <ul className="list-inside list-disc space-y-1 text-xs text-muted-foreground">
          <li>{t('forgotChild')}</li>
          <li>
            {t('forgotNoTelegram')} <SupportContacts />
          </li>
        </ul>
        <Link href="/login" className="text-sm text-primary underline underline-offset-2">
          ← {t('login')}
        </Link>
      </Card>
    </div>
  );
}
