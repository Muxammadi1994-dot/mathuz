import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ATT_SECTIONS, ATT_SKILLS } from '@mathuz/content';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { formatDate } from '@/lib/dates';
import { pageTitle } from '@/lib/page-title';
import { SKILL_POINTS, forecast, nextWave, weeklyPlan } from '@/lib/attestation';
import {
  archiveOverview,
  attestationMastery,
  attestationResults,
} from '@/lib/services/attestation';
import { CategoryCalculator } from '@/components/attestation/category-calculator';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, Td, Th } from '@/components/ui/table';
import { startAttestationAction } from './actions';

export const generateMetadata = pageTitle('nav.attestation');

const TIPS = [
  'probability',
  'calculus',
  'solids',
  'drawings',
  'context',
  'word',
  'formulas',
] as const;
/** Topic of each forecast tip, to open its past questions. */
const TIP_SKILL: Record<(typeof TIPS)[number], string> = {
  probability: 'att-probability',
  calculus: 'att-derivative',
  solids: 'att-polyhedra',
  drawings: 'att-triangles',
  context: 'att-combinatorics',
  word: 'att-word-problems',
  formulas: 'att-expressions',
};

export default async function AttestationPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ limit?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireLearner();
  const t = await getTranslations('attestation');
  const [archive, mastery, results] = await Promise.all([
    archiveOverview(user.id),
    attestationMastery(user.id),
    attestationResults(user.id),
  ]);
  const { limit } = await searchParams;
  const li = Math.max(0, ['uz', 'ru', 'en'].indexOf(locale));
  const now = new Date();
  const wave = nextWave(now);
  const weeks = Math.max(1, Math.floor((wave.date.getTime() - now.getTime()) / (7 * 86_400_000)));
  const f = forecast(mastery);
  const plan = weeklyPlan(weeks, mastery);
  const title = Object.fromEntries(ATT_SKILLS.map((s) => [s.id, s.title[li]!]));
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <p className="max-w-2xl text-muted-foreground">{t('desc')}</p>
      </header>
      {limit && (
        <p className="text-sm text-warning" role="status">
          {t('limit')}{' '}
          <Link href="/plans" className="underline underline-offset-2">
            {t('plans')}
          </Link>
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <CardTitle>{t('forecast.title')}</CardTitle>
          <p className="text-4xl font-bold tabular-nums text-primary" data-testid="att-forecast">
            {t('forecast.score', { n: f.score })}
          </p>
          <p className="text-sm text-muted-foreground">
            {f.checked < f.total
              ? t('forecast.partial', { n: f.checked, total: f.total })
              : t('forecast.full')}
          </p>
          <div className="flex flex-wrap gap-2">
            <form action={startAttestationAction.bind(null, false)}>
              <Button type="submit" data-testid="att-mock">
                {t('mock')}
              </Button>
            </form>
            <form action={startAttestationAction.bind(null, true)}>
              <Button type="submit" variant="outline" data-testid="att-mock-past">
                {t('mockPast')}
              </Button>
            </form>
          </div>
          <p className="text-xs text-muted-foreground">{t('mockHint')}</p>
          {results.length > 0 && (
            <ul className="space-y-1 border-t border-border pt-3 text-sm">
              {results.map((r) => (
                <li key={r.id} className="flex justify-between gap-2">
                  <span className="text-muted-foreground">{formatDate(r.finishedAt!, locale)}</span>
                  <Link
                    href={`/exam/result/${r.id}`}
                    className="font-medium text-primary underline underline-offset-2"
                  >
                    {t('forecast.score', { n: r.rawScore ?? 0 })}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <CategoryCalculator forecast={f.score} />
      </div>

      <section className="space-y-3" data-testid="att-archive">
        <h2 className="text-lg font-semibold">{t('archive.title')}</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t('archive.desc', { n: archive.total })}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {archive.sessions.map((s) => (
            <Card key={s.id} className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <CardTitle className="text-base">{s.title[li]}</CardTitle>
                <span className="text-sm text-muted-foreground">
                  {t('archive.count', { n: s.count })}
                </span>
              </div>
              <Progress value={s.solved / s.count} label={t('archive.solved')} />
              <p className="text-xs text-muted-foreground">
                {t('archive.solvedN', { n: s.solved, total: s.count })}
              </p>
              <Button asChild size="sm" variant="outline">
                <Link href={`/attestatsiya/arxiv?s=${s.id}`} data-testid={`session-${s.id}`}>
                  {t('archive.open')}
                </Link>
              </Button>
            </Card>
          ))}
        </div>
        <p className="max-w-2xl text-xs text-muted-foreground">{t('archive.note')}</p>
      </section>

      <Card className="space-y-3" data-testid="att-topics">
        <CardTitle>{t('topics.title')}</CardTitle>
        <CardDescription>{t('topics.desc')}</CardDescription>
        <Table>
          <thead>
            <tr>
              <Th>{t('topics.topic')}</Th>
              <Th>{t('topics.no')}</Th>
              <Th>{t('topics.points')}</Th>
              {archive.sessions.map((s) => (
                <Th key={s.id} className="whitespace-nowrap">
                  {s.title[li]}
                </Th>
              ))}
              <Th>{t('topics.level')}</Th>
              <Th>
                <span className="sr-only">{t('topics.open')}</span>
              </Th>
            </tr>
          </thead>
          <tbody>
            {ATT_SECTIONS.map((sec) => [
              <tr key={sec.id}>
                <th
                  scope="colgroup"
                  colSpan={5 + archive.sessions.length}
                  className="px-2 pb-1 pt-4 text-left font-semibold"
                >
                  {sec.title[li]}
                </th>
              </tr>,
              ...sec.skills.map((s) => {
                const m = mastery[s.id];
                const row = archive.bySkill[s.id];
                return (
                  <tr key={s.id}>
                    <Td className="min-w-52">
                      <Link
                        href={`/skill/${s.id}`}
                        className="text-primary underline-offset-2 hover:underline"
                      >
                        {s.title[li]}
                      </Link>
                    </Td>
                    <Td className="whitespace-nowrap">{s.spec}</Td>
                    <Td>{Math.round(SKILL_POINTS[s.id]!)}</Td>
                    {archive.sessions.map((x) => (
                      <Td key={x.id}>
                        {row?.[x.id] ? (
                          <Link
                            href={`/attestatsiya/arxiv?s=${x.id}&t=${s.id}`}
                            className="text-primary underline underline-offset-2"
                          >
                            {row[x.id]}
                          </Link>
                        ) : (
                          '–'
                        )}
                      </Td>
                    ))}
                    <Td>{m && m.attempts > 0 ? `${Math.round(m.pKnown * 100)}%` : '–'}</Td>
                    <Td>
                      <Link
                        href={`/practice/${s.id}`}
                        className="whitespace-nowrap text-primary underline underline-offset-2"
                      >
                        {t('topics.practice')}
                      </Link>
                    </Td>
                  </tr>
                );
              }),
            ])}
          </tbody>
        </Table>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3" data-testid="att-plan">
          <CardTitle>{t('plan.title')}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {t(`plan.wave.${wave.season}`, { year: wave.date.getUTCFullYear(), weeks })}
          </p>
          <ol className="space-y-3">
            {plan.map((b) => (
              <li key={b.from} className="flex gap-3 text-sm">
                <Badge tone={b.kind === 'mock' ? 'warning' : 'default'} className="h-fit shrink-0">
                  {b.from === b.to
                    ? t('plan.week', { n: b.from })
                    : t('plan.weeks', { from: b.from, to: b.to })}
                </Badge>
                <span>
                  {b.kind === 'mock'
                    ? t('plan.mock')
                    : b.skills.map((id, i) => (
                        <span key={id}>
                          {i > 0 && ', '}
                          <Link
                            href={`/skill/${id}`}
                            className="text-primary underline-offset-2 hover:underline"
                          >
                            {title[id]}
                          </Link>
                        </span>
                      ))}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-muted-foreground">{t('plan.note')}</p>
        </Card>
        <Card className="space-y-3">
          <CardTitle>{t('tips.title')}</CardTitle>
          <CardDescription>{t('tips.desc')}</CardDescription>
          <ul className="space-y-2 text-sm">
            {TIPS.map((k) => (
              <li key={k}>
                {t(`tips.${k}`)}{' '}
                <Link
                  href={`/attestatsiya/arxiv?t=${TIP_SKILL[k]}`}
                  className="whitespace-nowrap text-primary underline underline-offset-2"
                >
                  {t('tips.open')}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
