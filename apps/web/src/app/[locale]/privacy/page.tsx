import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PRIVACY } from '@/content/legal';
import { LegalPage } from '@/components/legal/legal-page';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');
  return <LegalPage title={t('privacy')} sections={PRIVACY} locale={locale} />;
}
