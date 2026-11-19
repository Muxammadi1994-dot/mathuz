import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BookOpen, GraduationCap, Globe2 } from 'lucide-react';
import { db } from '@/lib/db';
import { getTracks } from '@/lib/services/curriculum';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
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
    title: t('catalog.metaTitle'),
    description: t('catalog.metaDescription'),
    alternates: publicAlternates(locale, '/catalog'),
  };
}

const GROUPS = [
  { kind: 'school', icon: BookOpen },
  { kind: 'exam', icon: GraduationCap },
  { kind: 'international', icon: Globe2 },
] as const;

/** Open list of the programmes: school grades, exams, international tests — each with its sections and topics. */
export default async function CatalogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('public');
  const tracks = await getTracks();
  const units = await db.unit.findMany({
    where: { trackId: { in: tracks.map((tr) => tr.id) } },
    select: { trackId: true, _count: { select: { topics: true } } },
  });
  const count = (id: string) => {
    const mine = units.filter((u) => u.trackId === id);
    return { units: mine.length, topics: mine.reduce((s, u) => s + u._count.topics, 0) };
  };
  return (
    <div className="space-y-10 py-4">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">{t('catalog.title')}</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">{t('catalog.intro')}</p>
      </header>
      {GROUPS.map((g) => {
        const list = tracks.filter((tr) => tr.kind === g.kind);
        if (!list.length) return null;
        return (
          <section key={g.kind} className="space-y-3">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <g.icon className="h-5 w-5 text-primary" aria-hidden /> {t(`catalog.kinds.${g.kind}`)}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((tr) => {
                const c = count(tr.id);
                return (
                  <Card key={tr.id} className="space-y-1" data-testid={`catalog-${tr.slug}`}>
                    <h3 className="font-semibold">{loc(tr.title, locale)}</h3>
                    <p className="text-sm text-muted-foreground">{loc(tr.description, locale)}</p>
                    {c.topics > 0 && (
                      <p className="text-xs text-primary">
                        {t('catalog.size', { units: c.units, topics: c.topics })}
                      </p>
                    )}
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">{t('catalog.howTitle')}</h2>
        <ul className="list-inside list-disc space-y-1 text-muted-foreground">
          {(['how1', 'how2', 'how3', 'how4'] as const).map((k) => (
            <li key={k}>{t(`catalog.${k}`)}</li>
          ))}
        </ul>
      </section>
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
