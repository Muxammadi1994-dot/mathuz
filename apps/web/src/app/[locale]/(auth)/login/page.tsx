import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { LoginForm } from './login-form';
import { pageTitle } from '@/lib/page-title';
import { env } from '@/lib/env';

export const generateMetadata = pageTitle('auth.loginTitle');

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <Card className="space-y-4">
        <CardTitle as="h1">{t('loginTitle')}</CardTitle>
        <LoginForm />
        <Link
          href="/forgot"
          className="block text-sm text-primary underline underline-offset-2"
          data-testid="forgot-link"
        >
          {t('forgotLink')}
        </Link>
        <p className="text-sm text-muted-foreground">
          {t('noAccount')}{' '}
          <Link href="/register" className="text-primary underline underline-offset-2">
            {t('register')}
          </Link>
        </p>
      </Card>
      {/* demo accounts exist only on demo installations */}
      {env().SEED_DEMO_USERS === 'true' && (
        <p className="text-xs text-muted-foreground">{t('demo')}</p>
      )}
    </div>
  );
}
