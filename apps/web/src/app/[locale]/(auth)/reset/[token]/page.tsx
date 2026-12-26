import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { validReset } from '@/lib/services/password-reset';
import { ResetForm } from './reset-form';

// a reset link must never be indexed, cached or leak through the Referer header
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};
export const dynamic = 'force-dynamic';

export default async function ResetPage({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  const ok = await validReset(token);
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <Card className="space-y-4">
        <CardTitle as="h1">{t('resetTitle')}</CardTitle>
        {ok ? (
          <ResetForm token={token} />
        ) : (
          <>
            <p role="alert" className="text-sm text-danger" data-testid="reset-expired">
              {t('linkExpired')}
            </p>
            <Link href="/forgot" className="text-sm text-primary underline underline-offset-2">
              {t('forgotTitle')} →
            </Link>
          </>
        )}
      </Card>
    </div>
  );
}
