import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { AFTER_SIGN_UP, type LandingId } from '@/lib/landing';
import { FaqList } from './faq-list';
import { PublicFooter } from './public-footer';

const cta =
  'inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-2 text-center font-medium';

export function LandingSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

/** Frame of an open page for teachers: heading, main button, figures, the page's own sections, questions. */
export async function TeacherLanding({
  id,
  stats,
  faq,
  children,
}: {
  id: LandingId;
  stats: { value: string; label: string }[];
  /** number of questions and answers in the messages (q1/a1 …) */
  faq: number;
  children: ReactNode;
}) {
  const t = await getTranslations('ustozlar');
  const user = await getCurrentUser();
  const href = user ? AFTER_SIGN_UP[id] : `/register?role=teacher&next=${id}`;
  const start = user ? t('open') : t('start');
  return (
    <div className="mx-auto max-w-4xl space-y-12 py-4 sm:py-8">
      <header className="space-y-5 text-center">
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {t(`${id}.h1`)}
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">{t(`${id}.lead`)}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={href}
            data-testid="landing-start"
            className={`${cta} bg-primary text-primary-foreground hover:bg-primary/90`}
          >
            {start}
          </Link>
          <a href="#namuna" className={`${cta} border border-border bg-card hover:bg-muted`}>
            {t('try')}
          </a>
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse justify-end rounded-xl border border-border bg-card p-4"
            >
              <dt className="text-sm text-muted-foreground">{s.label}</dt>
              <dd className="text-2xl font-bold text-primary">{s.value}</dd>
            </div>
          ))}
        </dl>
      </header>
      {children}
      <LandingSection title={t('faq')}>
        <FaqList
          items={Array.from({ length: faq }, (_, i) => ({
            q: t(`${id}.q${i + 1}`),
            a: t(`${id}.a${i + 1}`),
          }))}
        />
      </LandingSection>
      <section className="space-y-4 rounded-2xl bg-primary p-8 text-center text-primary-foreground">
        <h2 className="text-2xl font-bold">{t(`${id}.ctaTitle`)}</h2>
        <p className="mx-auto max-w-xl">{t(`${id}.ctaText`)}</p>
        <Link href={href} className={`${cta} bg-white text-primary hover:bg-white/90`}>
          {start}
        </Link>
      </section>
      <PublicFooter />
    </div>
  );
}
