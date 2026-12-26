import { getTranslations, setRequestLocale } from 'next-intl/server';
import { REFUND } from '@/content/legal-offer';
import { LegalPage } from '@/components/legal/legal-page';
import { pageTitle } from '@/lib/page-title';

export const dynamic = 'force-dynamic';
export const generateMetadata = pageTitle('legal.refund');

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');
  return <LegalPage title={t('refund')} sections={REFUND} locale={locale} offer />;
}
