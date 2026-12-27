import { getTranslations, setRequestLocale } from 'next-intl/server';
import { STEM_READINGS } from '@mathuz/content';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { pageTitle } from '@/lib/page-title';
import { termsIn } from '@/lib/services/sat';
import { loc } from '@/lib/utils';
import { ReadingDrill } from '@/components/sat/reading-drill';

export const generateMetadata = pageTitle('sat.read.title');

const shuffle = <T,>(xs: readonly T[]) =>
  xs
    .map((x) => [Math.random(), x] as const)
    .sort((a, b) => a[0] - b[0])
    .map(([, x]) => x);

export default async function ReadingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ s?: string }>;
}) {
  const { locale } = await params;
  const { s } = await searchParams;
  setRequestLocale(locale);
  await requireLearner();
  const t = await getTranslations('sat');
  const items = shuffle(STEM_READINGS)
    .slice(0, 10)
    .map((r) => ({
      id: r.id,
      stem: r.stem,
      terms: locale === 'en' ? [] : termsIn(r.stem, locale),
      options: shuffle(r.options.map((o, i) => ({ text: loc(o, locale), right: i === 0 }))),
      why: loc(r.why, locale),
    }));
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link href="/sat" className="text-sm text-primary underline underline-offset-2">
        ← {t('back')}
      </Link>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{t('read.title')}</h1>
        <p className="text-muted-foreground">{t('read.desc')}</p>
      </div>
      <ReadingDrill key={s ?? 'first'} items={items} />
    </div>
  );
}
