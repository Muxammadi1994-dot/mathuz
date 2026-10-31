import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { RegisterForm } from './register-form';

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  return (
    <Card className="mx-auto max-w-sm space-y-4">
      <CardTitle>{t('registerTitle')}</CardTitle>
      <RegisterForm />
      <p className="text-sm text-muted-foreground">
        {t('haveAccount')}{' '}
        <Link href="/login" className="text-primary underline underline-offset-2">
          {t('login')}
        </Link>
      </p>
    </Card>
  );
}
