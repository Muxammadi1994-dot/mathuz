import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { LoginForm } from './login-form';

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <Card className="space-y-4">
        <CardTitle>{t('loginTitle')}</CardTitle>
        <LoginForm />
        <p className="text-sm text-muted-foreground">
          {t('noAccount')}{' '}
          <Link href="/register" className="text-primary underline underline-offset-2">
            {t('register')}
          </Link>
        </p>
      </Card>
      <p className="text-xs text-muted-foreground">{t('demo')}</p>
    </div>
  );
}
