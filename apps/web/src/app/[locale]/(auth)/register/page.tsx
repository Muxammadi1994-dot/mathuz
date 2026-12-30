import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardTitle } from '@/components/ui/card';
import { landingId } from '@/lib/landing';
import { pageTitle } from '@/lib/page-title';
import { RegisterForm } from './register-form';

export const generateMetadata = pageTitle('auth.registerTitle');

export default async function RegisterPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ref?: string; role?: string; next?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('auth');
  const sp = await searchParams;
  const ref = String(sp.ref ?? '').slice(0, 16);
  return (
    <Card className="mx-auto max-w-sm space-y-4">
      <CardTitle as="h1">{t('registerTitle')}</CardTitle>
      {ref && (
        <p className="rounded-lg bg-success/10 p-2 text-sm" data-testid="invite-note">
          {t('invited')}
        </p>
      )}
      <RegisterForm refCode={ref} initialRole={sp.role} next={landingId(sp.next)} />
      <p className="text-sm text-muted-foreground">
        {t('haveAccount')}{' '}
        <Link href="/login" className="text-primary underline underline-offset-2">
          {t('login')}
        </Link>
      </p>
    </Card>
  );
}
