import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FAQ } from '@/content/faq';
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
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q[l],
      acceptedAnswer: { '@type': 'Answer', text: f.a[l] },
    })),
  };
  return (
    <div className="mx-auto max-w-3xl space-y-8 py-4">
      <h1 className="text-center text-3xl font-bold">{t('faq.title')}</h1>
      <div className="space-y-2">
        {FAQ.map((f) => (
          <details
            key={f.q.en}
            className="group rounded-xl border border-border bg-card p-4"
            data-testid="faq-item"
          >
            <summary className="flex cursor-pointer list-none items-center gap-2 font-medium">
              <span className="flex-1">{f.q[l]}</span>
              <span className="text-muted-foreground transition-transform group-open:rotate-90">
                ›
              </span>
            </summary>
            <p className="mt-2 leading-relaxed text-muted-foreground">{f.a[l]}</p>
          </details>
        ))}
      </div>
      <script
        nonce={nonce}
        type="application/ld+json"
        // the text is our own (src/content/faq.ts); '<' is escaped so it cannot close the script tag
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
      />
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
