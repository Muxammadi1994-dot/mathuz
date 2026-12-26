import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Presentation, Dumbbell, Search } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getMasteryMap, getTrackTree, getTracks } from '@/lib/services/curriculum';
import { masteryLevel } from '@/lib/mastery';
import { DEFAULT_TRACK, loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { pageTitle } from '@/lib/page-title';
import { Progress } from '@/components/ui/progress';

const tone = {
  new: 'muted',
  learning: 'warning',
  practiced: 'default',
  mastered: 'success',
} as const;

export const generateMetadata = pageTitle('nav.map');

/**
 * The programme as chapters: a chapter card has its board lesson once, each concept is a compact row with its
 * own lesson and practice. Sections fold; the one the student is working on is open. Search filters by title.
 */
export default async function MapPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ track?: string; q?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations();
  const sp = await searchParams;
  const tracks = await getTracks();
  const slug = sp.track ?? user.trackSlug ?? DEFAULT_TRACK;
  const tree = await getTrackTree(slug);
  const mastery = await getMasteryMap(user.id);
  const q = (sp.q ?? '').trim().toLowerCase();
  const matches = (title: unknown) => !q || loc(title, locale).toLowerCase().includes(q);

  const units = (tree?.units ?? [])
    .map((u) => ({
      ...u,
      topics: u.topics
        .map((tp) => ({
          ...tp,
          skills: matches(tp.title) ? tp.skills : tp.skills.filter((s) => matches(s.title)),
        }))
        .filter((tp) => tp.skills.length > 0),
    }))
    .filter((u) => u.topics.length > 0);
  const levelOf = (id: string) => {
    const m = mastery.get(id);
    return masteryLevel(m?.pKnown, m?.attempts ?? 0);
  };
  // the section being worked on: the first one with a concept not mastered yet
  const current = units.findIndex((u) =>
    u.topics.some((tp) => tp.skills.some((s) => levelOf(s.id) !== 'mastered')),
  );

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('map.title')}</h1>
      <nav aria-label={t('map.chooseTrack')} className="flex gap-2 overflow-x-auto pb-1">
        {tracks.map((tr) => (
          <Link
            key={tr.slug}
            href={{ pathname: '/map', query: { track: tr.slug } }}
            aria-current={tr.slug === slug ? 'page' : undefined}
            className={`shrink-0 rounded-full border px-3 py-1 text-sm ${tr.slug === slug ? 'border-primary bg-accent text-primary' : 'border-border'}`}
          >
            {loc(tr.title, locale)}
          </Link>
        ))}
      </nav>
      <form className="relative max-w-md" role="search">
        <input type="hidden" name="track" value={slug} />
        <Search
          className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground"
          aria-hidden
        />
        <input
          name="q"
          defaultValue={sp.q ?? ''}
          placeholder={t('map.search')}
          aria-label={t('map.search')}
          className="h-9 w-full rounded-lg border border-border bg-card pl-8 pr-2 text-sm"
          data-testid="map-search"
        />
      </form>
      {units.length === 0 && <p className="text-sm text-muted-foreground">{t('map.nothing')}</p>}
      {units.map((u, ui) => {
        const all = u.topics.flatMap((tp) => tp.skills);
        const done = all.filter((s) => levelOf(s.id) === 'mastered').length;
        return (
          <details
            key={u.id}
            open={!!q || ui === current || (current < 0 && ui === 0)}
            className="group rounded-xl border border-border"
          >
            <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
              <span className="flex-1 font-semibold">{loc(u.title, locale)}</span>
              <span className="text-xs text-muted-foreground">
                {t('map.unitProgress', { done, total: all.length })}
              </span>
              <span className="text-muted-foreground transition-transform group-open:rotate-90">
                ›
              </span>
            </summary>
            <div className="grid gap-3 p-3 pt-0 md:grid-cols-2">
              {u.topics.map((tp) => (
                <Card key={tp.id} className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="mr-auto font-medium">{loc(tp.title, locale)}</h3>
                    <Link
                      href={`/stage/topic/${tp.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-primary px-2.5 py-1 text-xs text-primary-foreground"
                      data-testid="map-board-lesson"
                    >
                      <Presentation className="h-3.5 w-3.5" aria-hidden /> {t('map.chapterLesson')}
                    </Link>
                    <Link
                      href={`/learn/${tp.id}`}
                      className="rounded-lg bg-accent px-2.5 py-1 text-xs text-primary"
                    >
                      {t('map.chapterPage')}
                    </Link>
                  </div>
                  <ul className="divide-y divide-border">
                    {tp.skills.map((s) => {
                      const level = levelOf(s.id);
                      const hasContent = s._count.questions > 0;
                      return (
                        <li key={s.id} className="space-y-1 py-2" data-testid={`skill-${s.id}`}>
                          <div className="flex items-start gap-2">
                            <span className="flex-1 text-sm">{loc(s.title, locale)}</span>
                            <Badge tone={tone[level]}>{t(`map.levels.${level}`)}</Badge>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Progress
                              value={mastery.get(s.id)?.pKnown ?? 0}
                              label={t('practice.mastery')}
                              className="h-1.5 min-w-24 flex-1"
                            />
                            {hasContent ? (
                              <>
                                <Link
                                  href={`/stage/concept/${s.id}`}
                                  className="text-xs text-primary underline-offset-2 hover:underline"
                                >
                                  {t('map.conceptLesson')}
                                </Link>
                                <Link
                                  href={`/skill/${s.id}`}
                                  className="text-xs text-primary underline-offset-2 hover:underline"
                                >
                                  {t('skill.theory')}
                                </Link>
                                <Link
                                  href={`/practice/${s.id}`}
                                  className="inline-flex items-center gap-1 text-xs text-primary underline-offset-2 hover:underline"
                                >
                                  <Dumbbell className="h-3.5 w-3.5" aria-hidden />{' '}
                                  {t('skill.practice')}
                                </Link>
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                {t('map.comingSoon')}
                              </span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}
