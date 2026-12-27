import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ATT_SESSIONS, ATT_SKILLS } from '@mathuz/content';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { pageTitle } from '@/lib/page-title';
import { cn } from '@/lib/utils';
import { archivePage, isHome, questionNo } from '@/lib/services/attestation';
import { toPublic } from '@/lib/services/practice';
import { PastQuestion } from '@/components/attestation/past-question';

export const generateMetadata = pageTitle('attestation.archive.title');

export default async function AttestationArchive({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ s?: string; t?: string; p?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireLearner();
  const sp = await searchParams;
  const li = Math.max(0, ['uz', 'ru', 'en'].indexOf(locale));
  const session = ATT_SESSIONS.find((x) => x.id === sp.s);
  const skill = ATT_SKILLS.find((x) => x.id === sp.t);
  const t = await getTranslations('attestation');
  const r = await archivePage({
    session: session?.id,
    skillId: skill?.id,
    page: Number(sp.p) || 1,
  });
  const skillTitle = Object.fromEntries(ATT_SKILLS.map((x) => [x.id, x.title[li]!]));
  const sessionTitle = Object.fromEntries(ATT_SESSIONS.map((x) => [x.id, x.title[li]!]));
  const href = (o: { s?: string; t?: string; p?: number }) => {
    const q = new URLSearchParams();
    if (o.s) q.set('s', o.s);
    if (o.t) q.set('t', o.t);
    if (o.p && o.p > 1) q.set('p', String(o.p));
    return `/attestatsiya/arxiv${q.size ? `?${q}` : ''}`;
  };
  const chip = (active: boolean) =>
    cn(
      'whitespace-nowrap rounded-full border px-3 py-1 text-sm',
      active ? 'border-primary bg-accent font-medium text-primary' : 'border-border hover:bg-muted',
    );
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="space-y-1">
        <Link href="/attestatsiya" className="text-sm text-primary underline underline-offset-2">
          {t('title')}
        </Link>
        <h1 className="text-2xl font-bold">
          {session ? session.title[li] : t('archive.title')}
          {skill && ` · ${skill.title[li]}`}
        </h1>
        <p className="text-sm text-muted-foreground">{t('archive.count', { n: r.total })}</p>
      </header>
      <nav aria-label={t('archive.bySession')} className="flex flex-wrap gap-2">
        <Link href={href({ t: skill?.id })} className={chip(!session)}>
          {t('archive.all')}
        </Link>
        {ATT_SESSIONS.map((x) => (
          <Link key={x.id} href={href({ s: x.id, t: skill?.id })} className={chip(session === x)}>
            {x.title[li]}
          </Link>
        ))}
      </nav>
      {skill ? (
        <p className="flex flex-wrap gap-4 text-sm">
          <Link
            href={href({ s: session?.id })}
            className="text-primary underline underline-offset-2"
          >
            {t('archive.allTopics')}
          </Link>
          <Link href={`/skill/${skill.id}`} className="text-primary underline underline-offset-2">
            {t('archive.theory')}
          </Link>
        </p>
      ) : (
        <details className="text-sm">
          <summary className="cursor-pointer font-medium">{t('archive.byTopic')}</summary>
          <ul className="mt-2 flex flex-wrap gap-2">
            {ATT_SKILLS.filter((x) => r.skills[x.id]).map((x) => (
              <li key={x.id}>
                <Link href={href({ s: session?.id, t: x.id })} className={chip(false)}>
                  {x.title[li]} ({r.skills[x.id]})
                </Link>
              </li>
            ))}
          </ul>
        </details>
      )}
      {r.total === 0 && <p className="text-muted-foreground">{t('archive.empty')}</p>}
      {r.questions.map((q) => {
        const from = r.sessionsOf(q.tags);
        return (
          <PastQuestion
            key={q.id}
            q={toPublic(q, locale)}
            label={
              session && !isHome(q.id, session.id)
                ? t('q.repeat')
                : t('q.no', { n: questionNo(q.tags) })
            }
            topic={skillTitle[q.skillId] ?? ''}
            sessions={from.map((s) => sessionTitle[s] ?? s)}
            restored={q.tags.includes('restored')}
            unsure={q.tags.includes('unsure')}
          />
        );
      })}
      {r.pages > 1 && (
        <nav aria-label={t('archive.pages')} className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: r.pages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={href({ s: session?.id, t: skill?.id, p })}
              aria-current={p === r.page ? 'page' : undefined}
              className={chip(p === r.page)}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
