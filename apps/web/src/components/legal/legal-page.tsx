import { getTranslations } from 'next-intl/server';
import type { LegalSection } from '@/content/legal';
import { LEGAL_UPDATED } from '@/content/legal';
import { env } from '@/lib/env';
import { formatDate } from '@/lib/dates';

type Loc = 'uz' | 'ru' | 'en';

export async function LegalPage({
  title,
  sections,
  locale,
}: {
  title: string;
  sections: LegalSection[];
  locale: string;
}) {
  const t = await getTranslations('legal');
  const l = (['uz', 'ru', 'en'].includes(locale) ? locale : 'uz') as Loc;
  const e = env();
  return (
    <article className="mx-auto max-w-2xl space-y-5 py-4" data-testid="legal-page">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-sm text-muted-foreground">
        {t('updated', { date: formatDate(new Date(LEGAL_UPDATED), locale) })}
      </p>
      {sections.map((s) => (
        <section key={s.title.en} className="space-y-2">
          <h2 className="text-lg font-semibold">{s.title[l]}</h2>
          {s.body.map((b) => (
            <p key={b.en} className="leading-relaxed">
              {b[l]}
            </p>
          ))}
        </section>
      ))}
      <section className="space-y-1 border-t border-border pt-4 text-sm">
        <p>
          {t('operator')}: {e.LEGAL_OPERATOR ?? 'OnlineMath'}
        </p>
        {e.SUPPORT_EMAIL && (
          <p>
            {t('contact')}:{' '}
            <a href={`mailto:${e.SUPPORT_EMAIL}`} className="text-primary underline">
              {e.SUPPORT_EMAIL}
            </a>
          </p>
        )}
      </section>
    </article>
  );
}
