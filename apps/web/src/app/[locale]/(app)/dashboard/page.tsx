import { RenewalNotice } from '@/components/plans/renewal-notice';
import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import {
  BookOpen,
  ClipboardList,
  Dumbbell,
  Flame,
  PlayCircle,
  RotateCcw,
  Star,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { STUDY_CONTEXTS, getTodayPlan, skillInfos } from '@/lib/services/plan';
import { MASTERY_THRESHOLD } from '@/lib/mastery';
import { DEFAULT_TRACK, loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cookies } from 'next/headers';
import { GettingStarted } from '@/components/dashboard/getting-started';
import { START_HIDDEN_COOKIE, startChecklist } from '@/lib/services/onboarding';
import { openNotes, studentAssignmentWhere } from '@/lib/services/review';
import { pageTitle } from '@/lib/page-title';
import { ReviewNotes } from '@/components/review/review-notes';

const icons = { lesson: BookOpen, practice: Dumbbell, review: RotateCcw } as const;

export const generateMetadata = pageTitle('nav.dashboard');

export default async function Dashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  if (!user.onboarded) redirect(`/${locale}/onboarding`);
  const t = await getTranslations();
  const track = user.trackSlug ?? DEFAULT_TRACK;
  const hidden = (await cookies()).get(START_HIDDEN_COOKIE)?.value === '1';
  const last = await db.stageProgress.findFirst({
    where: { userId: user.id, completed: false, step: { gt: 0 } },
    orderBy: { updatedAt: 'desc' },
  });
  const resumeTopic = last
    ? await db.topic.findUnique({ where: { id: last.topicId }, select: { title: true } })
    : null;
  const resume = last && resumeTopic ? { topicId: last.topicId, title: resumeTopic.title } : null;
  const [notes, pendingHw] = await Promise.all([
    openNotes(user.id, locale, { limit: 4 }),
    db.assignment.findMany({
      where: { ...studentAssignmentWhere(user.id), submissions: { none: { userId: user.id } } },
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { id: true, title: true, dueAt: true, questionIds: true },
    }),
  ]);
  const [start, diag, plan, skills] = await Promise.all([
    startChecklist(user.id),
    db.diagnosticSession.findFirst({ where: { userId: user.id, completedAt: { not: null } } }),
    getTodayPlan(user.id, track),
    skillInfos(user.id, track),
  ]);
  const titles = new Map(skills.map((s) => [s.skillId, s.title]));
  const done = new Set(
    (
      await db.attempt.findMany({
        where: {
          userId: user.id,
          context: { in: STUDY_CONTEXTS },
          createdAt: { gte: new Date(new Date().setUTCHours(0, 0, 0, 0)) },
        },
        select: { question: { select: { skillId: true } } },
      })
    ).map((a) => a.question.skillId),
  );
  const domains = new Map<string, { title: unknown; sum: number; n: number }>();
  for (const s of skills) {
    const key = JSON.stringify(s.unitTitle);
    const d = domains.get(key) ?? { title: s.unitTitle, sum: 0, n: 0 };
    d.sum += s.pKnown ?? 0;
    d.n++;
    domains.set(key, d);
  }
  const weakest = skills
    .filter((s) => (s.attempts ?? 0) > 0 && (s.pKnown ?? 0) < MASTERY_THRESHOLD)
    .sort((a, b) => (a.pKnown ?? 0) - (b.pKnown ?? 0))
    .slice(0, 3);
  const mastered = skills.filter((s) => (s.pKnown ?? 0) >= MASTERY_THRESHOLD).length;
  const due = skills.filter(
    (s) => (s.pKnown ?? 0) >= MASTERY_THRESHOLD && s.dueAt && s.dueAt <= new Date(),
  ).length;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('dashboard.hello', { name: user.displayName })}</h1>
      {user.role === 'student' && <RenewalNotice students={[{ id: user.id }]} locale={locale} />}
      {resume && (
        <Link
          href={`/stage/topic/${resume.topicId}`}
          className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/15 to-transparent p-4 hover:from-primary/20"
          data-testid="resume-lesson"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <PlayCircle className="h-5 w-5" aria-hidden />
          </span>
          <span className="flex-1">
            <span className="block text-xs text-muted-foreground">{t('dashboard.resume')}</span>
            <span className="block font-semibold">{loc(resume.title, locale)}</span>
          </span>
          <span className="text-sm text-primary">{t('dashboard.resumeCta')} →</span>
        </Link>
      )}
      {pendingHw.length > 0 && (
        <Card className="space-y-2" data-testid="pending-homework">
          <CardTitle className="flex items-center gap-2 text-base">
            <ClipboardList className="h-5 w-5 text-primary" aria-hidden />
            {t('dashboard.pendingHomework')}
          </CardTitle>
          <ul className="space-y-1">
            {pendingHw.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/homework/${a.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-muted"
                >
                  <span className="truncate">{a.title}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {t('dashboard.hwCount', { n: a.questionIds.length })}
                    {a.dueAt ? ` · ${formatDate(a.dueAt, locale)}` : ''}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
      <ReviewNotes notes={notes} compact />
      {!hidden && start.done < start.steps.length && <GettingStarted {...start} />}
      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <Flame className="mx-auto h-5 w-5 text-warning" aria-hidden />
          <p className="text-xl font-semibold" data-testid="streak">
            {user.streak}
          </p>
          <p className="text-xs text-muted-foreground">
            {t('common.streak', { count: user.streak })}
          </p>
        </Card>
        <Card className="text-center">
          <Star className="mx-auto h-5 w-5 text-primary" aria-hidden />
          <p className="text-xl font-semibold">{user.xp}</p>
          <p className="text-xs text-muted-foreground">{t('plan.xpTotal')}</p>
        </Card>
        <Card className="text-center">
          <p className="text-xl font-semibold">
            {mastered}/{skills.length}
          </p>
          <p className="text-xs text-muted-foreground">{t('dashboard.mastered')}</p>
        </Card>
      </div>

      <Card className="space-y-3" data-testid="today-plan">
        {!diag ? (
          <>
            <CardTitle>{t('dashboard.todayPlan')}</CardTitle>
            <p className="text-sm text-muted-foreground">{t('dashboard.noPlan')}</p>
            <Button asChild data-testid="start-diagnostic">
              <Link href="/diagnostic">{t('dashboard.startDiagnostic')}</Link>
            </Button>
          </>
        ) : (
          <CardTitle>
            {t('plan.title', { minutes: plan.minutes, count: plan.items.length })}
          </CardTitle>
        )}
        {plan.items.length === 0 && diag && (
          <p className="text-sm text-muted-foreground">{t('plan.empty')}</p>
        )}
        <ul className="space-y-2">
          {plan.items.map((it) => {
            const Icon = icons[it.kind];
            const href = it.kind === 'lesson' ? `/skill/${it.skillId}` : `/practice/${it.skillId}`;
            return (
              <li key={`${it.kind}-${it.skillId}`}>
                <Link
                  href={href}
                  className="flex items-center gap-3 rounded-lg border border-border p-3 hover:bg-muted"
                  data-testid="plan-item"
                >
                  <Icon className="h-5 w-5 text-primary" aria-hidden />
                  <span className="flex-1">
                    <span className="block text-xs text-muted-foreground">
                      {t(`plan.${it.kind}`)}
                    </span>
                    {loc(titles.get(it.skillId), locale)}
                  </span>
                  <span
                    className={`text-sm tabular-nums ${done.has(it.skillId) ? 'text-success' : 'text-muted-foreground'}`}
                  >
                    {done.has(it.skillId) ? '✓ ' : ''}
                    {t('common.minutes', { count: it.minutes })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {due > 0 && (
          <p className="text-xs text-muted-foreground">{t('plan.reviewsDue', { count: due })}</p>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-3">
          <CardTitle className="text-base">{t('plan.domainProgress')}</CardTitle>
          {[...domains.values()].map((d) => (
            <div key={JSON.stringify(d.title)} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{d.title ? loc(d.title, locale) : t('plan.foundation')}</span>
                <span className="tabular-nums">{Math.round((d.sum / d.n) * 100)}%</span>
              </div>
              <Progress value={d.sum / d.n} />
            </div>
          ))}
        </Card>
        <Card className="space-y-3">
          <CardTitle className="text-base">{t('dashboard.weakest')}</CardTitle>
          {weakest.length === 0 && (
            <p className="text-sm text-muted-foreground">{t('dashboard.noWeakest')}</p>
          )}
          {weakest.map((s) => (
            <Link
              key={s.skillId}
              href={`/practice/${s.skillId}`}
              className="flex justify-between text-sm hover:text-primary"
            >
              <span>{loc(s.title, locale)}</span>
              <span className="tabular-nums">{Math.round((s.pKnown ?? 0) * 100)}%</span>
            </Link>
          ))}
          <div className="flex flex-wrap gap-2 pt-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/mock">{t('plan.mockCta')}</Link>
            </Button>
            {diag && (
              <Button asChild variant="ghost" size="sm">
                <Link href="/diagnostic">{t('plan.retake')}</Link>
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
