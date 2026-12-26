import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { studentPath } from '@/lib/services/path';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { pageTitle } from '@/lib/page-title';
import { placementAction, savePathSettingsAction } from './actions';

const TONE = {
  mastered: 'success',
  assumed: 'muted',
  weak: 'danger',
  learning: 'warning',
  todo: 'default',
} as const;

export const generateMetadata = pageTitle('nav.path');

export default async function PathPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations('path');
  const slug = user.trackSlug;
  const track = slug ? await db.track.findFirst({ where: { slug, status: 'published' } }) : null;
  if (!slug || !track)
    return (
      <Card className="mx-auto max-w-md space-y-3 text-center">
        <p>{t('noProgram')}</p>
        <Button asChild>
          <Link href="/programs">{t('choose')}</Link>
        </Button>
      </Card>
    );
  const { summary: p, info, enrollment } = await studentPath(user.id, slug);
  const title = (id: string) => loc(info.get(id)?.title, locale);
  const fmt = { format: (d: Date) => formatDate(d, locale) };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{t('title')}</h1>
        <Button asChild variant="outline" size="sm">
          <Link href="/programs">{t('change')}</Link>
        </Button>
      </div>
      <p className="text-muted-foreground" data-testid="path-program">
        {t('program', { name: loc(track.title, locale) })}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-2" data-testid="path-pace">
          <p className="font-semibold">{t('remaining', { n: p.remaining })}</p>
          <p className="text-sm">{t('capacity', { n: p.capacityPerWeek })}</p>
          {p.neededPerWeek != null && (
            <p className="text-sm">{t('needed', { n: p.neededPerWeek })}</p>
          )}
          <p className="text-sm">{t('finish', { date: fmt.format(p.projectedFinish) })}</p>
          {p.onTrack != null && (
            <Badge tone={p.onTrack ? 'success' : 'danger'}>
              {p.onTrack ? t('onTrack') : t('behind')}
            </Badge>
          )}
          {p.toVerify.length > 0 && (
            <form
              action={placementAction.bind(null, slug)}
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              <span className="text-sm text-muted-foreground">
                {t('verify', { n: p.toVerify.length })}
              </span>
              <Button type="submit" size="sm" variant="outline" data-testid="path-placement">
                {t('verifyBtn')}
              </Button>
            </form>
          )}
        </Card>
        <Card>
          <CardTitle className="mb-2 text-base">{t('settings')}</CardTitle>
          <form
            action={savePathSettingsAction.bind(null, slug)}
            className="grid grid-cols-3 items-end gap-2 text-sm"
          >
            <label className="space-y-1">
              <span>{t('grade')}</span>
              <input
                name="grade"
                type="number"
                min={1}
                max={11}
                defaultValue={enrollment?.startGrade ?? user.grade ?? ''}
                className="h-9 w-full min-w-0 rounded-lg border border-border bg-card px-2"
                data-testid="path-grade"
              />
            </label>
            <label className="space-y-1">
              <span>{t('examDate')}</span>
              <input
                name="examDate"
                type="date"
                defaultValue={enrollment?.examDate?.toISOString().slice(0, 10) ?? ''}
                className="h-9 w-full min-w-0 rounded-lg border border-border bg-card px-2"
                data-testid="path-exam-date"
              />
            </label>
            <label className="space-y-1">
              <span>{t('weekly')}</span>
              <input
                name="weeklyMinutes"
                type="number"
                min={30}
                max={1200}
                step={10}
                defaultValue={enrollment?.weeklyMinutes ?? 150}
                className="h-9 w-full min-w-0 rounded-lg border border-border bg-card px-2"
                data-testid="path-weekly"
              />
            </label>
            <Button
              type="submit"
              size="sm"
              className="col-span-3 justify-self-start"
              data-testid="path-save"
            >
              {t('save')}
            </Button>
          </form>
        </Card>
      </div>

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('next')}</CardTitle>
        {p.next.length === 0 ? (
          <p className="text-sm">{t('done')}</p>
        ) : (
          <ol className="space-y-2" data-testid="path-next">
            {p.next.map((id, i) => {
              const s = p.steps.find((x) => x.id === id)!;
              return (
                <li
                  key={id}
                  className="flex flex-wrap items-center gap-2 border-b border-border pb-2 last:border-0 last:pb-0"
                >
                  <span className="flex w-full gap-2 sm:w-auto sm:flex-1">
                    <span className="w-5 shrink-0 text-muted-foreground">{i + 1}.</span>
                    {title(id)}
                  </span>
                  {s.foundation && <Badge tone="muted">{t('foundation')}</Badge>}
                  <Badge tone={TONE[s.status]}>{t(`status.${s.status}`)}</Badge>
                  <Button asChild size="sm" variant="ghost" className="ml-auto sm:ml-0">
                    <Link href={`/skill/${id}`}>{t('learn')}</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/practice/${id}`}>{t('practice')}</Link>
                  </Button>
                </li>
              );
            })}
          </ol>
        )}
      </Card>

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('byGrade')}</CardTitle>
        <div className="space-y-2" data-testid="path-grades">
          {p.byGrade.map((g) => (
            <div
              key={String(g.grade)}
              className="grid grid-cols-[6rem_1fr_4rem] items-center gap-2 text-sm"
            >
              <span>{g.grade ? t('gradeN', { n: g.grade }) : t('other')}</span>
              <Progress value={g.total ? g.done / g.total : 0} />
              <span className="text-right text-muted-foreground">
                {g.done}/{g.total}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
