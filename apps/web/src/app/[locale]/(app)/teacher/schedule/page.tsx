import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { teacherGroupFilter } from '@/lib/services/groups';
import { programOptions } from '@/lib/services/curriculum';
import { teacherSlots } from '@/lib/services/schedule';
import { SLOT_MODES } from '@/lib/booking';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { LocalTime, TzOffsetField } from '@/components/ui/local-time';
import { pageTitle } from '@/lib/page-title';
import {
  attendanceAction,
  cancelSlotAction,
  createSlotAction,
  startSlotLiveAction,
} from './actions';

const sel = 'h-10 w-full rounded-lg border border-border bg-card px-3 text-sm';

export const generateMetadata = pageTitle('nav.schedule');

export default async function TeacherSchedule({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale } = await params;
  const { error } = await searchParams;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin', 'admin']);
  const t = await getTranslations('teacherSchedule');
  const ts = await getTranslations('schedule');
  const tp = await getTranslations('plans');
  const [slots, groups, programs] = await Promise.all([
    teacherSlots(user.id),
    db.group.findMany({
      where: await teacherGroupFilter(user.id, user.role),
      orderBy: { name: 'asc' },
    }),
    programOptions(locale),
  ]);
  const now = Date.now();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      {error && (
        <p role="alert" className="rounded-lg bg-danger/10 p-3 text-danger">
          {ts.has(`errors.${error}`) ? ts(`errors.${error}` as never) : error}
        </p>
      )}
      <Card>
        <CardTitle className="mb-3 text-base">{t('new')}</CardTitle>
        <form action={createSlotAction} className="grid gap-3 sm:grid-cols-3">
          <TzOffsetField />
          <label className="space-y-1 text-sm">
            <span>{t('date')}</span>
            <Input type="datetime-local" name="startsAt" required data-testid="slot-start" />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('minutes')}</span>
            <Input type="number" name="minutes" defaultValue={60} min={15} max={240} step={5} />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('mode')}</span>
            <select name="mode" className={sel} data-testid="slot-mode">
              {SLOT_MODES.map((m) => (
                <option key={m} value={m}>
                  {tp(`modes.${m}` as never)}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('capacity')}</span>
            <Input
              type="number"
              name="capacity"
              defaultValue={1}
              min={1}
              max={100}
              data-testid="slot-capacity"
            />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('group')}</span>
            <select name="groupId" className={sel}>
              <option value="">{t('noGroup')}</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('program')}</span>
            <select name="trackSlug" className={sel}>
              <option value="">—</option>
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm sm:col-span-2">
            <span>{t('topic')}</span>
            <Input name="topic" maxLength={120} data-testid="slot-topic" />
          </label>
          <Button type="submit" className="self-end" data-testid="slot-create">
            {t('create')}
          </Button>
        </form>
      </Card>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('upcoming')}</CardTitle>
        {slots.length === 0 && <p className="text-sm text-muted-foreground">{ts('none')}</p>}
        <ul className="space-y-3" data-testid="teacher-slots">
          {slots.map((s) => {
            const people = s.group
              ? s.group.members.map((m) => ({
                  id: m.user.id,
                  name: m.user.profile?.displayName ?? '',
                }))
              : s.bookings.map((b) => ({
                  id: b.student.id,
                  name: b.student.profile?.displayName ?? '',
                }));
            const present = new Set(
              s.bookings.filter((b) => b.status === 'attended').map((b) => b.studentId),
            );
            const live = s.room && !s.room.endedAt;
            return (
              <li key={s.id} className="space-y-2 rounded-lg border p-3">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <LocalTime iso={s.startsAt.toISOString()} locale={locale} />
                  <Badge tone="muted">{tp(`modes.${s.mode}` as never)}</Badge>
                  <span className="mr-auto font-medium">{s.topic ?? s.group?.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {ts('seats', { n: s.bookings.length, cap: s.capacity })}
                  </span>
                  {s.payoutId && (
                    <Badge tone="success" data-testid="slot-paid">
                      {t('paid')}
                    </Badge>
                  )}
                  {s.status === 'cancelled' ? (
                    <Badge tone="danger">{t('cancelled')}</Badge>
                  ) : (
                    <>
                      {live ? (
                        <Button asChild size="sm">
                          <Link href={`/live/${s.room!.id}`}>{t('open')}</Link>
                        </Button>
                      ) : (
                        <form action={startSlotLiveAction.bind(null, s.id)}>
                          <Button type="submit" size="sm" data-testid="slot-start-live">
                            {t('start')}
                          </Button>
                        </form>
                      )}
                      {s.startsAt.getTime() > now && (
                        <form action={cancelSlotAction.bind(null, s.id)}>
                          <Button type="submit" size="sm" variant="ghost">
                            {t('cancel')}
                          </Button>
                        </form>
                      )}
                    </>
                  )}
                </div>
                {people.length > 0 && s.status !== 'cancelled' && !s.payoutId && (
                  <form
                    action={attendanceAction.bind(null, s.id)}
                    className="flex flex-wrap items-center gap-3 text-sm"
                  >
                    <span className="text-muted-foreground">{t('students')}:</span>
                    {people.map((p) => (
                      <label key={p.id} className="flex items-center gap-1">
                        <input
                          type="checkbox"
                          name="present"
                          value={p.id}
                          defaultChecked={present.has(p.id)}
                        />{' '}
                        {p.name}
                      </label>
                    ))}
                    <Button type="submit" size="sm" variant="outline" data-testid="slot-attendance">
                      {t('attendance')}
                    </Button>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
