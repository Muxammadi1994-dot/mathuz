import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { requireUser } from '@/lib/auth/guard';
import { Card, CardTitle } from '@/components/ui/card';

export default async function Dashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  if (!user.onboarded) redirect(`/${locale}/onboarding`);
  const t = await getTranslations('dashboard');
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('hello', { name: user.displayName })}</h1>
      <Card>
        <CardTitle>{t('todayPlan')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('noPlan')}</p>
      </Card>
    </div>
  );
}
