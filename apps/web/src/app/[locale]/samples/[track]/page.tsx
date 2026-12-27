import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { loc, locList } from '@/lib/utils';
import { sampleProblems, sampleTracks } from '@/lib/services/samples';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';
import { PublicCta, PublicFooter, publicAlternates } from '@/components/public/public-footer';

export const dynamic = 'force-dynamic';

async function trackOf(slug: string) {
  return (await sampleTracks()).find((t) => t.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; track: string }>;
}): Promise<Metadata> {
  const { locale, track } = await params;
  const tr = await trackOf(track);
  if (!tr) return {};
  const t = await getTranslations({ locale, namespace: 'samples' });
  const name = loc(tr.title, locale);
  return {
    title: t('trackMetaTitle', { name }),
    description: t('trackMetaDescription', { name }),
    alternates: publicAlternates(locale, `/samples/${tr.slug}`),
  };
}

type Choice = { id: string; text: unknown };

/** Sample problems of one exam with worked solutions (open page for search engines and visitors). */
export default async function SampleTrack({
  params,
}: {
  params: Promise<{ locale: string; track: string }>;
}) {
  const { locale, track } = await params;
  setRequestLocale(locale);
  const tr = await trackOf(track);
  if (!tr) notFound();
  const t = await getTranslations('samples');
  const items = await sampleProblems(tr.slug);
  const name = loc(tr.title, locale);
  return (
    <div className="mx-auto max-w-3xl space-y-6 py-4">
      <Link href="/samples" className="text-sm text-primary">
        ← {t('title')}
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t('trackTitle', { name })}</h1>
        <p className="text-muted-foreground">{t('trackIntro', { n: items.length })}</p>
      </header>
      <ol className="space-y-4">
        {items.map(({ q, skillTitle, topicTitle }, i) => {
          const choices = (Array.isArray(q.choices) ? q.choices : []) as Choice[];
          const answer =
            q.type === 'multiple_choice'
              ? loc(choices.find((c) => c.id === q.answer)?.text, locale)
              : q.answer;
          const letters = 'ABCDEFGH';
          return (
            <li
              key={q.id}
              className="space-y-2 rounded-xl border border-border bg-card p-4"
              data-testid="sample-item"
            >
              <p className="text-xs text-muted-foreground">
                {i + 1}. {loc(topicTitle, locale)} · {loc(skillTitle, locale)}
              </p>
              <QuestionStem text={loc(q.stem, locale)} figure={q.figure} locale={locale} />
              {choices.length > 0 && (
                <ul className="grid gap-1 text-sm sm:grid-cols-2">
                  {choices.map((c, k) => (
                    <li key={c.id} className="flex gap-1.5">
                      <span className="font-semibold">{letters[k]})</span>
                      <MathText text={loc(c.text, locale)} />
                    </li>
                  ))}
                </ul>
              )}
              <details className="text-sm">
                <summary className="cursor-pointer text-primary">{t('showSolution')}</summary>
                <ol className="mt-2 list-inside list-decimal space-y-1">
                  {locList(q.solutionSteps, locale).map((s, k) => (
                    <MathText key={k} as="li" text={s} />
                  ))}
                </ol>
                <p className="mt-2 font-medium">
                  {t('answer')}: <MathText text={answer} />
                </p>
              </details>
            </li>
          );
        })}
      </ol>
      <PublicCta />
      <PublicFooter />
    </div>
  );
}
