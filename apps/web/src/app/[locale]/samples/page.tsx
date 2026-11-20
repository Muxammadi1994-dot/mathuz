import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { loc } from '@/lib/utils';
import { sampleTracks } from '@/lib/services/samples';
import { Card } from '@/components/ui/card';
import { PublicCta, PublicFooter, publicAlternates } from '@/components/public/public-footer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'samples' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: publicAlternates(locale, '/samples'),
  };
}

/** Open index of sample problems by exam. */
export default async function SamplesIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('samples');
  const tracks = await sampleTracks();
  return (
    <div className="space-y-8 py-4">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">{t('title')}</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">{t('intro')}</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.map((tr) => (
          <Link key={tr.id} href={`/samples/${tr.slug}`} data-testid={`samples-${tr.slug}`}>
            <Card className="h-full space-y-1 transition-colors hover:border-primary">
              <h2 className="font-semibold">{loc(tr.title, locale)}</h2>
              <p className="text-sm text-muted-foreground">{loc(tr.description, locale)}</p>
              <p className="text-xs text-primary">{t('open')} →</p>
            </Card>
          </Link>
        ))}
      </div>
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
