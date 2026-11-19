import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { env } from '@/lib/env';
import { ForgotForm } from './forgot-form';

export const metadata: Metadata = { robots: { index: false } };

export default async function ForgotPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  const support = env().SUPPORT_EMAIL;
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <Card className="space-y-4">
        <CardTitle>{t('forgotTitle')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('forgotHint')}</p>
        <ForgotForm />
        <ul className="list-inside list-disc space-y-1 text-xs text-muted-foreground">
          <li>{t('forgotChild')}</li>
          <li>
            {t('forgotNoTelegram')}
            {support && (
              <>
                {' '}
                <a href={`mailto:${support}`} className="text-primary underline">
                  {support}
                </a>
              </>
            )}
          </li>
        </ul>
        <Link href="/login" className="text-sm text-primary underline underline-offset-2">
          ← {t('login')}
        </Link>
      </Card>
    </div>
  );
}
