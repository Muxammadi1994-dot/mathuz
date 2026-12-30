import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FAQ } from '@/content/faq';
import { FaqList } from '@/components/public/faq-list';
import { PublicCta, PublicFooter, publicAlternates } from '@/components/public/public-footer';

type L = 'uz' | 'ru' | 'en';
const lang = (l: string): L => (l === 'ru' || l === 'en' ? l : 'uz');

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'public' });
  return {
    title: t('faq.metaTitle'),
    description: t('faq.metaDescription'),
    alternates: publicAlternates(locale, '/faq'),
  };
}

/** Questions asked before signing up; also given to search engines as FAQPage structured data. */
export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('public');
  const l = lang(locale);
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-4">
      <h1 className="text-center text-3xl font-bold">{t('faq.title')}</h1>
      <FaqList items={FAQ.map((f) => ({ q: f.q[l], a: f.a[l] }))} />
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
