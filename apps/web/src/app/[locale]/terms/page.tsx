import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TERMS } from '@/content/legal';
import { LegalPage } from '@/components/legal/legal-page';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');
  return <LegalPage title={t('terms')} sections={TERMS} locale={locale} />;
}
