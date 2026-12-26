import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Link } from '@/i18n/navigation';
import { formatDate } from '@/lib/dates';
import { masteryLevel } from '@/lib/mastery';
import { DEFAULT_TRACK, loc } from '@/lib/utils';
import { getTeacherGroup } from '@/lib/services/groups';
import { getMasteryMap, trackSkillsOrdered } from '@/lib/services/curriculum';
import { weeklyReport } from '@/lib/services/family';
import { openNotes } from '@/lib/services/review';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, Td, Th } from '@/components/ui/table';

const tone = {
  new: 'muted',
  learning: 'warning',
  practiced: 'default',
  mastered: 'success',
} as const;

/** One student of the teacher's group: this week, concepts by mastery (weakest first), homework, lessons, notes. */
export default async function GroupStudent({
  params,
}: {
  params: Promise<{ locale: string; id: string; userId: string }>;
}) {
  const { locale, id, userId } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['teacher', 'center_admin', 'admin']);
  const group = await getTeacherGroup(user.id, user.role, id);
  if (!group) notFound();
  const member = await db.groupMember.findUnique({
    where: { groupId_userId: { groupId: group.id, userId } },
    include: { user: { select: { email: true, username: true, profile: true } } },
  });
  if (!member || member.role !== 'student') notFound();
  const t = await getTranslations('studentView');
  const tm = await getTranslations('map');
  const [week, mastery, ordered, notes, assignments, lessons] = await Promise.all([
    weeklyReport(userId),
    getMasteryMap(userId),
    trackSkillsOrdered(group.trackSlug ?? DEFAULT_TRACK),
    openNotes(userId, locale, { limit: 10 }),
    db.assignment.findMany({
      where: { groupId: group.id },
      include: { submissions: { where: { userId } } },
      orderBy: { createdAt: 'desc' },
    }),
    db.booking.findMany({
      where: { studentId: userId, slot: { teacherId: group.ownerId } },
      include: { slot: true },
      orderBy: { slot: { startsAt: 'desc' } },
      take: 20,
    }),
  ]);
  const p = member.user.profile;
  const skills = ordered.map((o) => {
    const m = mastery.get(o.skill.id);
    return {
      id: o.skill.id,
      title: o.skill.title,
      topic: o.topicTitle,
      attempts: m?.attempts ?? 0,
      correct: m?.correct ?? 0,
      pKnown: m?.pKnown ?? 0,
      level: masteryLevel(m?.pKnown, m?.attempts ?? 0),
    };
  });
  const levels = { new: 0, learning: 0, practiced: 0, mastered: 0 };
  for (const s of skills) levels[s.level]++;
  const practised = skills
    .filter((s) => s.attempts > 0)
    .sort((a, b) => a.pKnown - b.pKnown)
    .slice(0, 25);
  const week7 = [
    [t('answers'), week.questions],
    [t('accuracy'), `${Math.round(week.accuracy * 100)}%`],
    [t('minutes'), week.minutes],
    [t('activeDays'), week.activeDays],
    [t('lessons'), week.lessons],
    [t('latestMock'), week.latestMock ?? '—'],
  ] as const;
  return (
    <div className="space-y-5">
      <Link href={`/teacher/groups/${group.id}`} className="text-sm text-primary">
        ← {group.name}
      </Link>
      <div className="space-y-1">
        <h1 className="text-2xl font-bold" data-testid="student-name">
          {p?.displayName}
        </h1>
        <p className="text-sm text-muted-foreground">
          {member.user.username ?? member.user.email}
          {p?.grade ? ` · ${t('grade', { n: p.grade })}` : ''} ·{' '}
          {t('streak', { n: p?.streak ?? 0 })} ·{' '}
          {p?.lastActiveOn
            ? t('lastActive', { date: formatDate(p.lastActiveOn, locale) })
            : t('neverActive')}
        </p>
      </div>

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('week')}</CardTitle>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
          {week7.map(([label, v]) => (
            <div key={label} className="rounded-lg bg-muted/60 p-2">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-lg font-semibold tabular-nums">{v}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3" data-testid="student-mastery">
        <CardTitle className="text-base">{t('concepts', { n: skills.length })}</CardTitle>
        <div className="flex flex-wrap gap-2 text-sm">
          {(['mastered', 'practiced', 'learning', 'new'] as const).map((l) => (
            <Badge key={l} tone={tone[l]}>
              {tm(`levels.${l}`)}: {levels[l]}
            </Badge>
          ))}
        </div>
        {practised.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noPractice')}</p>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">{t('weakestFirst')}</p>
            <ul className="divide-y divide-border">
              {practised.map((s) => (
                <li
                  key={s.id}
                  className="grid gap-1 py-2 sm:grid-cols-[1fr_8rem_9rem] sm:items-center"
                >
                  <span className="text-sm">
                    {loc(s.title, locale)}
                    <span className="block text-xs text-muted-foreground">
                      {loc(s.topic, locale)}
                    </span>
                  </span>
                  <Progress value={s.pKnown} label={loc(s.title, locale)} className="h-1.5" />
                  <span className="flex items-center gap-2 text-xs tabular-nums">
                    <Badge tone={tone[s.level]}>{tm(`levels.${s.level}`)}</Badge>
                    {s.correct}/{s.attempts}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-2 overflow-x-auto">
          <CardTitle className="text-base">{t('homework')}</CardTitle>
          {assignments.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noHomework')}</p>
          ) : (
            <Table data-testid="student-homework">
              <thead>
                <tr>
                  <Th>{t('task')}</Th>
                  <Th>{t('result')}</Th>
                  <Th>{t('when')}</Th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((a) => {
                  const s = a.submissions[0];
                  const late = !s && a.dueAt && a.dueAt.getTime() < Date.now();
                  return (
                    <tr key={a.id}>
                      <Td>{a.title}</Td>
                      <Td className="tabular-nums">
                        {s ? (
                          `${Math.round(s.score * 100)}%`
                        ) : (
                          <Badge tone={late ? 'danger' : 'muted'}>
                            {late ? t('overdue') : t('open')}
                          </Badge>
                        )}
                      </Td>
                      <Td className="text-xs">
                        {s
                          ? formatDate(s.submittedAt, locale, 'dateTime')
                          : a.dueAt
                            ? formatDate(a.dueAt, locale)
                            : '—'}
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Card>
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('liveLessons')}</CardTitle>
          {lessons.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('noLessons')}</p>
          ) : (
            <ul className="divide-y divide-border text-sm">
              {lessons.map((b) => (
                <li key={b.id} className="flex flex-wrap justify-between gap-2 py-1.5">
                  <span>
                    {formatDate(b.slot.startsAt, locale, 'weekdayTime')}
                    {b.slot.topic && (
                      <span className="text-muted-foreground"> · {b.slot.topic}</span>
                    )}
                  </span>
                  <Badge
                    tone={
                      b.status === 'attended'
                        ? 'success'
                        : b.status === 'missed'
                          ? 'danger'
                          : 'muted'
                    }
                  >
                    {t(`booking.${b.status}` as never)}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="space-y-2" data-testid="student-notes">
        <CardTitle className="text-base">{t('notes')}</CardTitle>
        <p className="text-xs text-muted-foreground">{t('notesHint')}</p>
        {notes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noNotes')}</p>
        ) : (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {notes.map((n) => (
              <li key={n.id}>
                {n.title}{' '}
                <Badge tone={n.kind === 'confused' ? 'warning' : 'danger'}>
                  {t(`noteKind.${n.kind}`)}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
