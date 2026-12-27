import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SAT_LEXICON } from '@mathuz/content';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { pageTitle } from '@/lib/page-title';
import { SAT_SKILL_IDS } from '@/lib/sat-plan';
import { lexCard, lexiconSession, lexiconStats } from '@/lib/services/sat';
import { loc } from '@/lib/utils';
import { LexiconDrill } from '@/components/sat/lexicon-drill';
import { LexiconList } from '@/components/sat/lexicon-list';
import { Progress } from '@/components/ui/progress';

export const generateMetadata = pageTitle('sat.lex.title');

export default async function LexiconPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ skill?: string; more?: string; n?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const user = await requireLearner();
  const t = await getTranslations('sat');
  const n = Number(sp.n);
  const [cards, stats, skills] = await Promise.all([
    lexiconSession(user.id, locale, {
      skillId: sp.skill,
      more: !!sp.more,
      ...(Number.isInteger(n) && n > 0 && n <= 40 ? { fresh: n } : {}),
    }),
    lexiconStats(user.id),
    db.skill.findMany({ where: { id: { in: SAT_SKILL_IDS } }, select: { id: true, title: true } }),
  ]);
  const titles = new Map(skills.map((s) => [s.id, loc(s.title, locale)]));
  const groups = ['', ...SAT_SKILL_IDS]
    .map((id) => ({
      title: id ? (titles.get(id) ?? id) : t('lex.general'),
      cards: SAT_LEXICON.filter((e) => e.skillId === id).map((e) => lexCard(e, locale)),
    }))
    .filter((g) => g.cards.length > 0);
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Link href="/sat" className="text-sm text-primary underline underline-offset-2">
        ← {t('back')}
      </Link>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{t('lex.title')}</h1>
        <p className="text-muted-foreground">{t('lex.desc')}</p>
        <Progress value={stats.learned / stats.total} />
        <p className="text-sm text-muted-foreground" data-testid="lex-progress">
          {t('lex.progress', { learned: stats.learned, total: stats.total })}
        </p>
      </div>
      <LexiconDrill key={sp.more ?? sp.skill ?? 'today'} cards={cards} />
      <LexiconList groups={groups} />
    </div>
  );
}
