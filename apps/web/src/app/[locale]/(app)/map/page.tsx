import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Presentation, BookOpen, Dumbbell } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getMasteryMap, getTrackTree, getTracks } from '@/lib/services/curriculum';
import { masteryLevel } from '@/lib/mastery';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const tone = {
  new: 'muted',
  learning: 'warning',
  practiced: 'default',
  mastered: 'success',
} as const;

export default async function MapPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ track?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations();
  const tracks = await getTracks();
  const slug = (await searchParams).track ?? user.trackSlug ?? 'sat';
  const tree = await getTrackTree(slug);
  const mastery = await getMasteryMap(user.id);

  return (
    <div className="space-y-5">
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
      {tree?.units.map((u) => (
        <section key={u.id} className="space-y-3">
          <h2 className="text-lg font-semibold">{loc(u.title, locale)}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {u.topics.flatMap((tp) =>
              tp.skills.map((s) => {
                const m = mastery.get(s.id);
                const level = masteryLevel(m?.pKnown, m?.attempts ?? 0);
                const hasContent = s._count.questions > 0;
                return (
                  <Card key={s.id} className="space-y-3" data-testid={`skill-${s.id}`}>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium">{loc(s.title, locale)}</h3>
                      <Badge tone={tone[level]}>{t(`map.levels.${level}`)}</Badge>
                    </div>
                    <Progress value={m?.pKnown ?? 0} label={t('practice.mastery')} />
                    {hasContent ? (
                      <div className="flex flex-wrap gap-2 text-sm">
                        <Link
                          href={`/learn/${tp.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-primary"
                        >
                          <BookOpen className="h-4 w-4" aria-hidden /> {t('skill.lesson')}
                        </Link>
                        <Link
                          href={`/stage/topic/${tp.id}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-primary-foreground"
                          data-testid="map-board-lesson"
                        >
                          <Presentation className="h-4 w-4" aria-hidden /> {t('stage.short')}
                        </Link>
                        <Link
                          href={`/skill/${s.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5"
                        >
                          {t('skill.theory')}
                        </Link>
                        <Link
                          href={`/practice/${s.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5"
                        >
                          <Dumbbell className="h-4 w-4" aria-hidden /> {t('skill.practice')}
                        </Link>
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground">{t('map.comingSoon')}</p>
                    )}
                  </Card>
                );
              }),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
