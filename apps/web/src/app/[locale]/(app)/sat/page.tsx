import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/dates';
import { pageTitle } from '@/lib/page-title';
import { effectiveTier, planPolicy } from '@/lib/plans';
import { distanceTo, estimateSatRange } from '@/lib/sat-score';
import { SAT_DATES, SAT_SKILL_IDS, SAT_SKILL_WEIGHT, type SatDay } from '@/lib/sat-plan';
import type { MockState } from '@/lib/services/mock';
import { satOverview } from '@/lib/services/sat';
import { cn, loc, todayUtc } from '@/lib/utils';
import { GoalForm } from '@/components/sat/goal-form';
import { ReferenceSheet } from '@/components/sat/reference-sheet';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export const generateMetadata = pageTitle('sat.title');

export default async function SatPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ bad?: string }>;
}) {
  const { locale } = await params;
  const { bad } = await searchParams;
  setRequestLocale(locale);
  const user = await requireLearner();
  const t = await getTranslations('sat');
  const [o, sub, mocks] = await Promise.all([
    satOverview(user.id),
    db.subscription.findUnique({ where: { userId: user.id } }),
    db.mockTest.count({ where: { id: { startsWith: 'sat-mock-' } } }),
  ]);
  const teacher = user.role === 'teacher' || user.role === 'center_admin';
  const today = todayUtc().toISOString().slice(0, 10);
  const date = (iso: string) => formatDate(new Date(iso), locale);
  const target = o.goal?.target ?? 750;
  const need = distanceTo(target, 0);

  const state = o.lastMock?.answers as unknown as MockState | undefined;
  const range = state?.route
    ? estimateSatRange(state.m1Correct ?? 0, state.m2Correct ?? 0, state.route)
    : null;
  const dist = o.lastMock ? distanceTo(target, o.lastMock.rawScore ?? 0) : null;
  const practised = Object.keys(o.pKnown).length > 0;
  const weak = [...SAT_SKILL_IDS]
    .sort(
      (a, b) =>
        SAT_SKILL_WEIGHT[b]! * (1.15 - (o.pKnown[b] ?? 0)) -
        SAT_SKILL_WEIGHT[a]! * (1.15 - (o.pKnown[a] ?? 0)),
    )
    .slice(0, 4);
  const title = (id: string) => loc(o.titles.get(id), locale) || id;
  const now = o.plan?.days.find((d) => d.date === today);

  const weeks: SatDay[][] = [];
  for (const d of o.plan?.days ?? []) {
    const w = Math.floor((d.day - 1) / 7);
    (weeks[w] ??= []).push(d);
  }
  const dates = SAT_DATES.filter((d) => d.on > today);

  const dayText = (d: SatDay) =>
    d.kind === 'mock' ? (
      <Link
        href="/mock?all=1"
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        {t('plan.mock', { n: d.mock ?? 1 })}
      </Link>
    ) : d.kind === 'fix' ? (
      o.lastMock ? (
        <Link
          href={`/mock/result/${o.lastMock.id}`}
          className="text-primary underline-offset-4 hover:underline"
        >
          {t('plan.fix')}
        </Link>
      ) : (
        t('plan.fix')
      )
    ) : d.kind === 'light' ? (
      t('plan.light')
    ) : (
      <>
        {d.skillIds.map((id, i) => (
          <span key={id}>
            {i > 0 && ' · '}
            <Link
              href={`/practice/${id}`}
              className="text-primary underline-offset-4 hover:underline"
            >
              {title(id)}
            </Link>
          </span>
        ))}
        <span className="text-muted-foreground"> · {t('plan.questions', { n: d.questions })}</span>
      </>
    );
  const wordsLink = (d: SatDay) =>
    d.words > 0 && (
      <Link
        href={`/sat/lexicon?n=${d.words}${d.skillIds[0] ? `&skill=${d.skillIds[0]}` : ''}`}
        className="text-primary underline-offset-4 hover:underline"
      >
        {t('plan.words', { n: d.words })}
      </Link>
    );

  const tools = [
    {
      href: '/sat/lexicon',
      title: t('tools.lexicon'),
      desc: t('tools.lexiconDesc', {
        total: o.lexicon.total,
        due: o.lexicon.due,
        learned: o.lexicon.learned,
      }),
      id: 'lexicon',
    },
    {
      href: '/sat/reading',
      title: t('tools.reading'),
      desc: t('tools.readingDesc'),
      id: 'reading',
    },
    {
      href: '/mock?all=1',
      title: t('tools.mock'),
      desc: t('tools.mockDesc', { n: mocks }),
      id: 'mock',
    },
    { href: '/sat/desmos', title: t('tools.desmos'), desc: t('tools.desmosDesc'), id: 'desmos' },
  ];

  return (
    <div className="space-y-6">
      <header className="max-w-3xl space-y-2">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <p className="text-muted-foreground">{t('lead')}</p>
        {teacher && <p className="text-sm">{t('forTeacher')}</p>}
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <CardTitle>{t('goal.title')}</CardTitle>
          {bad && (
            <p role="alert" className="text-sm text-danger">
              {t('goal.badDate')}
            </p>
          )}
          <GoalForm
            key={o.goal ? `${o.goal.target}-${o.goal.examOn.toISOString()}` : 'new'}
            dates={dates.map((d) => ({
              on: d.on,
              label: t('goal.official', { date: date(d.on), by: date(d.registerBy) }),
            }))}
            goal={
              o.goal && {
                target: o.goal.target,
                examOn: o.goal.examOn.toISOString().slice(0, 10),
                minutesPerDay: o.goal.minutesPerDay,
              }
            }
          />
          <p className="text-sm text-muted-foreground" data-testid="sat-errors-allowed">
            {t('goal.errors', { target, need: need.need, errors: need.errorsAllowed })}
          </p>
        </Card>

        <Card className="space-y-3" data-testid="sat-now">
          <CardTitle>{t('now.title')}</CardTitle>
          {range && dist ? (
            <>
              <p className="text-sm text-muted-foreground">{t('now.last')}</p>
              <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-4xl font-bold tabular-nums">{o.lastMock!.scaledScore}</span>
                <span className="text-sm text-muted-foreground">
                  {t('now.range', { low: range.low, high: range.high })}
                </span>
              </p>
              <Progress value={Math.min(1, (o.lastMock!.rawScore ?? 0) / dist.need)} />
              <p className="text-sm">
                {dist.missing > 0
                  ? t('now.missing', { target, n: dist.missing })
                  : t('now.reached', { target })}
              </p>
              {state?.route === 'easy' && (
                <p className="text-sm text-muted-foreground">{t('now.easyRoute', { target })}</p>
              )}
            </>
          ) : (
            <p className="text-sm">{t('now.none')}</p>
          )}
          {o.openMock ? (
            <Button asChild variant="outline">
              <Link href={`/mock/run/${o.openMock.id}`}>{t('now.openMock')}</Link>
            </Button>
          ) : (
            !o.lastMock && (
              <Button asChild>
                <Link href="/mock?all=1">{t('tools.mock')}</Link>
              </Button>
            )
          )}
          {practised && (
            <div className="space-y-1">
              <p className="text-sm font-medium">{t('now.weak')}</p>
              <ul className="space-y-1 text-sm">
                {weak.map((id) => (
                  <li key={id} className="flex justify-between gap-3">
                    <Link
                      href={`/practice/${id}`}
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      {title(id)}
                    </Link>
                    <span className="text-muted-foreground tabular-nums">
                      {Math.round((o.pKnown[id] ?? 0) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </div>

      <Card className="space-y-4" data-testid="sat-plan">
        <div>
          <CardTitle>{t('plan.title')}</CardTitle>
          {o.plan && o.goal && (
            <p className="text-sm text-muted-foreground" data-testid="sat-plan-summary">
              {t('plan.summary', {
                weeks: o.plan.weeks,
                days: Math.max(
                  0,
                  Math.round((o.goal.examOn.getTime() - Date.parse(today)) / 86_400_000),
                ),
              })}
            </p>
          )}
        </div>
        {!o.plan && <p className="text-sm">{o.goal ? t('plan.past') : t('plan.none')}</p>}
        {o.plan?.tight && <p className="text-sm text-warning">{t('plan.tight')}</p>}
        {now && (
          <div className="space-y-1 rounded-lg bg-accent p-3" data-testid="sat-today">
            <p className="font-semibold">{t('plan.today', { n: now.day })}</p>
            <p className="text-sm">{dayText(now)}</p>
            {now.words > 0 && <p className="text-sm">{wordsLink(now)}</p>}
          </div>
        )}
        {weeks.map((w, i) => (
          <details key={i} open={w.some((d) => d.date === today)}>
            <summary className="cursor-pointer py-1 text-sm font-medium">
              {t('plan.week', { n: i + 1 })}{' '}
              <span className="font-normal text-muted-foreground">
                {date(w[0]!.date)} – {date(w[w.length - 1]!.date)}
              </span>
            </summary>
            <ol className="divide-y divide-border">
              {w.map((d) => (
                <li
                  key={d.day}
                  data-testid="sat-day"
                  className={cn(
                    'grid grid-cols-[2.5rem_1fr] gap-x-3 py-2 text-sm sm:grid-cols-[2.5rem_9rem_1fr_auto]',
                    d.date < today && 'opacity-60',
                  )}
                >
                  <span className="font-semibold tabular-nums">{d.day}</span>
                  <span className="text-muted-foreground">{date(d.date)}</span>
                  <span className="col-start-2 sm:col-start-3">{dayText(d)}</span>
                  <span className="col-start-2 sm:col-start-4 sm:text-right">{wordsLink(d)}</span>
                </li>
              ))}
            </ol>
          </details>
        ))}
        {o.plan && user.role !== 'admin' && (
          <p className="text-xs text-muted-foreground">
            {t('plan.mockLimit', { n: planPolicy(effectiveTier(sub)).mockTestsPerMonth })}
          </p>
        )}
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{t('tools.title')}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tools.map((x) => (
            <li key={x.id}>
              <Link
                href={x.href}
                data-testid={`sat-tool-${x.id}`}
                className="block h-full rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary"
              >
                <span className="font-semibold">{x.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{x.desc}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ReferenceSheet />
      </section>

      <Card className="space-y-3">
        <CardTitle>{t('topics.title')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('topics.note')}</p>
        <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {SAT_SKILL_IDS.map((id) => (
            <li key={id} className="flex items-center justify-between gap-3 text-sm">
              <Link
                href={`/practice/${id}`}
                className="text-primary underline-offset-4 hover:underline"
              >
                {title(id)}
              </Link>
              <span className="text-muted-foreground tabular-nums">
                {o.pKnown[id] === undefined ? '—' : `${Math.round(o.pKnown[id]! * 100)}%`}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-3" data-testid="sat-rules">
        <CardTitle>{t('rules.title')}</CardTitle>
        <ul className="list-disc space-y-2 pl-5 text-sm">
          {(teacher
            ? (['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'] as const)
            : (['r5', 'r6', 'r7'] as const)
          ).map((k) => (
            <li key={k}>{t(`rules.${k}`)}</li>
          ))}
        </ul>
        <p className="text-sm font-medium">{t('rules.dates')}</p>
        <ul className="space-y-1 text-sm">
          {dates.map((d) => (
            <li key={d.on}>{t('goal.official', { date: date(d.on), by: date(d.registerBy) })}</li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">{t('rules.datesNote')}</p>
      </Card>
    </div>
  );
}
