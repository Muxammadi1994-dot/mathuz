import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { listProducts } from '@/lib/services/subscriptions';
import { loc } from '@/lib/utils';
import { Link } from '@/i18n/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PublicCta, PublicFooter, publicAlternates } from '@/components/public/public-footer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'public' });
  return {
    title: t('pricing.metaTitle'),
    description: t('pricing.metaDescription'),
    alternates: publicAlternates(locale, '/pricing'),
  };
}

/** Open price list — the same products as the signed-in Plans page; choosing one starts with registration. */
export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('public');
  const tp = await getTranslations('plans');
  const products = await listProducts();
  const money = new Intl.NumberFormat(
    locale === 'en' ? 'en-US' : locale === 'ru' ? 'ru-RU' : 'uz-UZ',
  );
  return (
    <div className="space-y-10 py-4">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">{t('pricing.title')}</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">{t('pricing.intro')}</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <Card key={p.id} className="flex flex-col gap-2" data-testid={`price-${p.slug}`}>
            <Badge tone="muted" className="self-start">
              {tp(`modes.${p.mode}` as never)}
            </Badge>
            <h2 className="text-lg font-semibold">{loc(p.title, locale)}</h2>
            <p className="flex-1 text-sm text-muted-foreground">{loc(p.description, locale)}</p>
            <p className="font-bold">
              {p.price ? tp('perMonth', { price: money.format(p.price) }) : tp('free')}
            </p>
            {p.lessonsPerPeriod > 0 && (
              <p className="text-sm">{tp('lessons', { n: p.lessonsPerPeriod })}</p>
            )}
            <Link
              href="/register"
              className="mt-1 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              {p.price ? t('pricing.choose') : t('pricing.startFree')}
            </Link>
          </Card>
        ))}
      </div>
      <p className="text-center text-sm text-muted-foreground">{t('pricing.note')}</p>
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
