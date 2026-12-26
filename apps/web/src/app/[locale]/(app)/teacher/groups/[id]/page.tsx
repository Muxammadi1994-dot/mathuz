import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { trackSkillsOrdered } from '@/lib/services/curriculum';
import { publicOrigin } from '@/lib/origin';
import { CopyButton } from '@/components/ui/copy-button';
import { getTeacherGroup, groupAnalytics, withTeacherPlan } from '@/lib/services/groups';
import { groupOpenNotes } from '@/lib/services/review';
import { DEFAULT_TRACK, loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input, Label, Select } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Table, Td, Th } from '@/components/ui/table';
import { createAssignmentAction } from '../../actions';

export default async function GroupPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  // admins open any group from Admin → Teachers (read-only: no homework form, no live lesson)
  const user = await requireUser(['teacher', 'center_admin', 'admin']);
  const staff = user.role !== 'admin';
  const group = await getTeacherGroup(user.id, user.role, id);
  if (!group) notFound();
  const t = await getTranslations('teacher');
  const { members, assignments, hardest } = await groupAnalytics(group.id);
  const unclear = await groupOpenNotes(group.id);
  // students whose plan with a teacher has run out (teachers are platform staff: the admin sees this too)
  const paid = await withTeacherPlan(members.map((m) => m.userId));
  const activeLive = await db.liveRoom.findFirst({ where: { groupId: group.id, endedAt: null } });
  const ordered = await trackSkillsOrdered(group.trackSlug ?? DEFAULT_TRACK, {
    withQuestions: true,
  });
  // the homework picker groups concepts by topic (one long list was hard to use)
  const byTopic: { title: unknown; skills: (typeof ordered)[number]['skill'][] }[] = [];
  for (const x of ordered) {
    const last = byTopic[byTopic.length - 1];
    if (last && last.title === x.topicTitle) last.skills.push(x.skill);
    else byTopic.push({ title: x.topicTitle, skills: [x.skill] });
  }
  const link = `${await publicOrigin()}/${locale}/join/${group.inviteCode}`;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{group.name}</h1>
        {!staff ? null : activeLive ? (
          <Button asChild variant="danger">
            <Link href={`/live/${activeLive.id}`}>🔴 {t('live')}</Link>
          </Button>
        ) : (
          <Button asChild variant="outline">
            <Link href={`/live/new?group=${group.id}`} data-testid="live-new">
              {t('live')}
            </Link>
          </Button>
        )}
      </div>
      <Card className="space-y-1">
        <CardTitle className="text-base">{t('invite')}</CardTitle>
        <p className="text-sm">
          {t('code')}:{' '}
          <span className="font-mono text-lg font-semibold" data-testid="invite-code">
            {group.inviteCode}
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <p
            className="min-w-0 flex-1 break-all text-sm text-muted-foreground"
            data-testid="invite-link"
          >
            {t('inviteLink')}: {link}
          </p>
          <CopyButton text={link} label={t('copyLink')} done={t('copied')} />
        </div>
      </Card>

      <Card className="space-y-3">
        <CardTitle className="text-base">{t('results')}</CardTitle>
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t('noMembers')}</p>
        ) : (
          <Table data-testid="results-table">
            <thead>
              <tr>
                <Th>{t('student')}</Th>
                {assignments.map((a) => (
                  <Th key={a.id}>{a.title}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.userId}>
                  <Td>
                    <Link
                      href={`/teacher/groups/${group.id}/students/${m.userId}`}
                      className="text-primary hover:underline"
                      data-testid="member-link"
                    >
                      {m.user.profile?.displayName}
                    </Link>
                    {!paid.has(m.userId) && (
                      <Badge tone="warning" className="ml-1" data-testid="member-no-plan">
                        {t('noPlan')}
                      </Badge>
                    )}
                  </Td>
                  {assignments.map((a) => {
                    const s = a.submissions.find((x) => x.userId === m.userId);
                    return (
                      <Td key={a.id}>{s ? `${Math.round(s.score * 100)}%` : t('notSubmitted')}</Td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      {unclear.length > 0 && (
        <Card className="space-y-2" data-testid="group-unclear">
          <CardTitle className="text-base">{t('unclear')}</CardTitle>
          <p className="text-xs text-muted-foreground">{t('unclearHint')}</p>
          <ul className="space-y-1 text-sm">
            {unclear.map((u) => (
              <li key={u.title} className="flex justify-between gap-2">
                <span className="truncate">{u.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {t('students', { n: u.students })}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {hardest.length > 0 && (
        <Card className="space-y-3">
          <CardTitle className="text-base">{t('hardest')}</CardTitle>
          {hardest.map((h) => (
            <div key={h.skillId} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>{loc(h.title, locale)}</span>
                <span className="tabular-nums">
                  {t('accuracy')}: {Math.round(h.accuracy * 100)}%
                </span>
              </div>
              <Progress value={h.accuracy} />
            </div>
          ))}
        </Card>
      )}

      {staff && (
        <Card className="space-y-3">
          <CardTitle className="text-base">{t('newAssignment')}</CardTitle>
          <form action={createAssignmentAction} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="groupId" value={group.id} />
            <div className="sm:col-span-2">
              <Label htmlFor="a-title">{t('assignmentTitle')}</Label>
              <Input id="a-title" name="title" required />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="a-skill">{t('skill')}</Label>
              <Select id="a-skill" name="skillId">
                {byTopic.map((g, i) => (
                  <optgroup key={i} label={loc(g.title, locale)}>
                    {g.skills.map((s) => (
                      <option key={s.id} value={s.id}>
                        {loc(s.title, locale)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="a-count">{t('count')}</Label>
              <Input id="a-count" name="count" type="number" min={1} max={20} defaultValue={5} />
            </div>
            <div>
              <Label htmlFor="a-diff">{t('difficulty')}</Label>
              <Select id="a-diff" name="difficulty" defaultValue="0">
                <option value="0">{t('any')}</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="a-src">{t('source')}</Label>
              <Select id="a-src" name="source" defaultValue="bank">
                <option value="bank">{t('bank')}</option>
                <option value="ai">{t('ai')}</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="a-due">{t('due')}</Label>
              <Input id="a-due" name="dueAt" type="date" />
            </div>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input type="checkbox" name="withLesson" value="1" data-testid="a-with-lesson" />
              {t('withLesson')}
            </label>
            <div className="sm:col-span-2">
              <Button type="submit" data-testid="assign">
                {t('assign')}
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="space-y-2">
        <CardTitle className="text-base">{t('assignments')}</CardTitle>
        {assignments.length === 0 && (
          <p className="text-sm text-muted-foreground">{t('noAssignments')}</p>
        )}
        {assignments.map((a) => (
          <div key={a.id} className="flex justify-between text-sm" data-testid="assignment-row">
            <span>{a.title}</span>
            <span className="text-muted-foreground">
              {a.questionIds.length} · {a.submissions.length}/{members.length}
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}
