import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { joinGroupAction } from './actions';
import { activeRoomsForStudent } from '@/lib/services/live';
import { openNotes, studentAssignmentWhere } from '@/lib/services/review';
import { pageTitle } from '@/lib/page-title';
import { ReviewNotes } from '@/components/review/review-notes';

export const generateMetadata = pageTitle('homework.title');

export default async function Homework({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ joined?: string; invalid?: string; needsPlan?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations('homework');
  const tl = await getTranslations('live');
  const sp = await searchParams;
  const live = await activeRoomsForStudent(user.id);
  const notes = await openNotes(user.id, locale, { limit: 8 });
  const assignments = await db.assignment.findMany({
    where: studentAssignmentWhere(user.id),
    include: { group: true, submissions: { where: { userId: user.id } } },
    orderBy: { createdAt: 'desc' },
  });
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      {sp.joined && (
        <p className="text-success" role="status">
          {t('joined', { name: sp.joined })}
        </p>
      )}
      {sp.needsPlan !== undefined && (
        <p className="rounded-lg bg-warning/10 p-3 text-sm" role="alert" data-testid="needs-plan">
          {t('needsPlan', { name: sp.needsPlan })}{' '}
          <Link href="/plans" className="font-medium text-primary underline">
            {t('choosePlan')}
          </Link>
        </p>
      )}
      {sp.invalid && (
        <p className="text-danger" role="alert">
          {t('invalidCode')}
        </p>
      )}
      {live.map((r) => (
        <Link
          key={r.id}
          href={`/live/${r.id}`}
          className="block rounded-lg border border-danger/40 bg-danger/5 p-3 text-sm"
          data-testid="live-banner"
        >
          🔴 {tl('active', { title: r.title })} — {tl('join')}
        </Link>
      ))}
      <ReviewNotes notes={notes} />
      <form action={joinGroupAction} className="flex max-w-sm gap-2">
        <Input
          name="code"
          placeholder={t('joinCode')}
          aria-label={t('joinCode')}
          className="uppercase"
          data-testid="join-code"
        />
        <Button type="submit" data-testid="join-btn">
          {t('join')}
        </Button>
      </form>
      {assignments.length === 0 && <p className="text-muted-foreground">{t('empty')}</p>}
      <div className="grid gap-2">
        {assignments.map((a) => {
          const s = a.submissions[0];
          return (
            <Link key={a.id} href={`/homework/${a.id}`} data-testid="homework-item">
              <Card className="flex items-center justify-between hover:bg-muted">
                <div>
                  <p className="font-medium">{a.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.group?.name ?? t('fromLesson')}
                    {a.dueAt
                      ? ` · ${t('due', { date: formatDate(a.dueAt, locale, 'dateTime') })}`
                      : ''}
                  </p>
                </div>
                <Badge tone={s ? 'success' : 'warning'}>
                  {s ? t('done', { score: Math.round(s.score * 100) }) : t('todo')}
                </Badge>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
