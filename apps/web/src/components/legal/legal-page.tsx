import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { LegalSection } from '@/content/legal';
import { LEGAL_UPDATED } from '@/content/legal';
import { Link } from '@/i18n/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { legalState } from '@/lib/legal';
import { OPERATOR_FIELDS } from '@/lib/legal-operator';
import { formatDate } from '@/lib/dates';

type Loc = 'uz' | 'ru' | 'en';

export async function LegalPage({
  title,
  sections,
  locale,
  offer = false,
}: {
  title: string;
  sections: LegalSection[];
  locale: string;
  /** Offer and refund rules: a draft only the admin can open until it is published on /admin/legal. */
  offer?: boolean;
}) {
  const t = await getTranslations('legal');
  const l = (['uz', 'ru', 'en'].includes(locale) ? locale : 'uz') as Loc;
  const { operator, published } = await legalState();
  const draft = offer && !published;
  if (draft && (await getCurrentUser())?.role !== 'admin') notFound();
  const date = offer ? published : LEGAL_UPDATED;
  const details = OPERATOR_FIELDS.filter((k) => k !== 'name' && k !== 'email' && operator[k]);
  return (
    <article className="mx-auto max-w-2xl space-y-5 py-4" data-testid="legal-page">
      {draft && (
        <p
          role="status"
          className="rounded-lg border border-warning/50 bg-warning/10 p-3 text-sm"
          data-testid="legal-draft"
        >
          {t('draft')}{' '}
          <Link href="/admin/legal" className="text-primary underline underline-offset-2">
            {t('openAdmin')}
          </Link>
        </p>
      )}
      <h1 className="text-2xl font-bold">{title}</h1>
      {date && (
        <p className="text-sm text-muted-foreground">
          {t(offer ? 'inForce' : 'updated', { date: formatDate(new Date(date), locale) })}
        </p>
      )}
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
      <section
        className="space-y-1 border-t border-border pt-4 text-sm"
        data-testid="legal-operator"
      >
        <p>
          {t('operator')}: {operator.name || 'OnlineMath'}
        </p>
        {offer &&
          details.map((k) => (
            <p key={k}>
              {t(`fields.${k}`)}: {operator[k]}
            </p>
          ))}
        {operator.email && (
          <p>
            {t('contact')}:{' '}
            <a href={`mailto:${operator.email}`} className="text-primary underline">
              {operator.email}
            </a>
          </p>
        )}
      </section>
    </article>
  );
}
